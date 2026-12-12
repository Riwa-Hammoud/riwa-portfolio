import gsap from "gsap";
import { ROBOT_CANVAS } from "./robot-config";

/**
 * Animation for the robot layers in HeroRobot.
 *
 * Design: GSAP tweens plain number objects (blink, typing, hop, poke), and one ticker callback
 * blends them with the pointer, smooths the result and writes `transform` on at most five
 * elements per frame. Only transforms and opacity change, so the layers stay on the
 * compositor and nothing repaints. Offsets are written in cqw, so they scale with the
 * portrait and need no resize handling.
 */

/** 1 source pixel in cqw, the width unit of the portrait frame. */
const CQW = 100 / ROBOT_CANVAS.width;
/** Farthest the pupils travel inside the visor, in source pixels. */
const EYE_RANGE = { x: 6, y: 4 };
const HEAD_LEAN = { rotate: 1.8, x: 1.4, y: 1 };
/** Where the pupils rest while the robot looks at the laptop (down and to the left). */
const LAPTOP_GAZE = { x: -5, y: 4.8 };

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const px = (n: number) => `${(n * CQW).toFixed(3)}cqw`;

function part(root: HTMLElement, name: string): HTMLElement {
  const el = root.querySelector<HTMLElement>(`[data-robot="${name}"]`);
  if (!el) throw new Error(`Robot layer "${name}" is missing`);
  return el;
}

export function startRobot(root: HTMLElement): () => void {
  const stack = part(root, "stack");
  const rest = part(root, "rest");
  const head = part(root, "head");
  const eyeLeft = part(root, "eye-left");
  const eyeRight = part(root, "eye-right");
  const glow = part(root, "glow");
  const shadow = part(root, "shadow");
  const hit = part(root, "hit");
  const hearts = Array.from(root.querySelectorAll<SVGElement>('[data-robot="heart"]'));
  const celebrate = part(root, "celebrate");
  const confetti = Array.from(root.querySelectorAll<HTMLElement>('[data-robot="confetti"]'));

  const fine = window.matchMedia("(pointer: fine)").matches;

  // Values that timelines tween. The ticker reads them every frame.
  const v = {
    blink: 1,
    look: 0, // 0 = follow the pointer, 1 = read the laptop
    nod: 0, // degrees, head tipped toward the laptop
    nodY: 0,
    scan: 0, // sideways drift of the pupils while reading
    tap: 0, // tiny head jolt on a keystroke
    glow: 0,
    glanceX: 0,
    glanceY: 0,
    hop: 0, // source pixels above the shoulder
    rock: 0, // degrees
    squash: 0, // 0..1
    grow: 0, // eyes widen when poked
    squint: 0, // eyes narrow into a smile
    wiggle: 0, // degrees, a giggle
    poke: 0, // head recoil, source pixels
  };

  // Pointer, in -1..1 relative to the robot.
  const pointer = { x: 0, y: 0, lastMove: -Infinity };
  // Smoothed output.
  const out = { ex: 0, ey: 0, hx: 0, hy: 0, hr: 0 };
  const written = { stack: "", head: "", eyeLeft: "", eyeRight: "", glow: -1, shadow: -1 };

  let active = true;
  let typing: gsap.core.Timeline | null = null;
  let celebrating: gsap.core.Timeline | null = null;
  let rect = stack.getBoundingClientRect();
  let rectDirty = false;

  // ---- Pointer ------------------------------------------------------------------------

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === "touch" || !active) return;
    if (rectDirty) {
      rect = stack.getBoundingClientRect();
      rectDirty = false;
    }
    // The eyes sit about 55% across and 29% down the robot's layer.
    const cx = rect.left + rect.width * 0.55;
    const cy = rect.top + rect.height * 0.29;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const reach = Math.max(260, Math.min(window.innerWidth, window.innerHeight) * 0.5);
    const dist = Math.hypot(dx, dy) || 1;
    const strength = Math.min(1, (dist / (dist + reach * 0.35)) * 1.25);
    pointer.x = (dx / dist) * strength;
    pointer.y = (dy / dist) * strength;
    pointer.lastMove = performance.now();
    if (typing) endTyping();
  };

  const onPointerLeave = () => {
    pointer.x = 0;
    pointer.y = 0;
    pointer.lastMove = -Infinity;
  };

  const markRectDirty = () => {
    rectDirty = true;
  };

  // ---- Render loop --------------------------------------------------------------------

  const render = (_time: number, deltaMs: number) => {
    if (!active) return;
    const dt = Math.min(deltaMs, 50) / 1000;
    const kEye = 1 - Math.exp(-dt / 0.07);
    const kHead = 1 - Math.exp(-dt / 0.22);
    const now = performance.now() / 1000;

    const pointerLive = now * 1000 - pointer.lastMove < 2500;
    const px0 = pointerLive ? pointer.x : v.glanceX;
    const py0 = pointerLive ? pointer.y : v.glanceY;

    const pointerEyeX = px0 * EYE_RANGE.x;
    const pointerEyeY = py0 * EYE_RANGE.y;
    const targetEx = pointerEyeX + (LAPTOP_GAZE.x + v.scan - pointerEyeX) * v.look;
    const targetEy = pointerEyeY + (LAPTOP_GAZE.y - pointerEyeY) * v.look;

    out.ex += (targetEx - out.ex) * kEye;
    out.ey += (targetEy - out.ey) * kEye;
    out.hx += (px0 * HEAD_LEAN.x - out.hx) * kHead;
    out.hy += (py0 * HEAD_LEAN.y - out.hy) * kHead;
    out.hr += (px0 * HEAD_LEAN.rotate - out.hr) * kHead;

    // A slow breath, switched off while typing so the head is steady.
    const breath = Math.sin(now * ((Math.PI * 2) / 4.4)) * (1 - v.look);
    const headRotate = out.hr + v.nod + v.wiggle + breath * 0.12;
    const headY = out.hy + v.nodY + v.tap + v.poke + breath * 0.7;

    // Eyes narrow a little toward the side they look at, which reads as depth.
    const squeeze = 1 - 0.07 * Math.min(1, Math.abs(out.ex) / EYE_RANGE.x);

    const stackT = `translate3d(0, ${px(-v.hop)}, 0) rotate(${v.rock.toFixed(3)}deg) scale(${(1 + v.squash * 0.025).toFixed(4)}, ${(1 - v.squash * 0.04).toFixed(4)})`;
    const headT = `translate3d(${px(out.hx)}, ${px(headY)}, 0) rotate(${headRotate.toFixed(3)}deg)`;
    const widen = 1 + v.grow * 0.2;
    const eyeSy = v.blink * widen * (1 - v.squint * 0.55);
    const eyeT = `translate3d(${px(out.ex)}, ${px(out.ey)}, 0) scale(${(squeeze * widen).toFixed(4)}, ${eyeSy.toFixed(4)})`;

    if (stackT !== written.stack) stack.style.transform = written.stack = stackT;
    if (headT !== written.head) head.style.transform = written.head = headT;
    if (eyeT !== written.eyeLeft) {
      eyeLeft.style.transform = eyeRight.style.transform = written.eyeLeft = eyeT;
    }
    // The shadow stays on the shoulder: it thins out while the robot is in the air.
    const shadowOpacity = Math.max(0.3, 1 - Math.min(1, v.hop / 14) * 0.7);
    if (shadowOpacity !== written.shadow) {
      shadow.style.opacity = String((written.shadow = shadowOpacity));
    }
    if (v.glow !== written.glow) glow.style.opacity = String((written.glow = v.glow));
  };

  // ---- Idle life ----------------------------------------------------------------------

  const timers: gsap.core.Tween[] = [];

  const blink = (double = false) => {
    const tl = gsap.timeline();
    tl.to(v, { blink: 0.06, duration: 0.075, ease: "power2.in" }).to(
      v,
      { blink: 1, duration: 0.12, ease: "power2.out" },
      ">0.025",
    );
    if (double) {
      tl.to(v, { blink: 0.06, duration: 0.07, ease: "power2.in" }, ">0.12").to(v, {
        blink: 1,
        duration: 0.12,
        ease: "power2.out",
      });
    }
  };

  const scheduleBlink = () => {
    timers.push(
      gsap.delayedCall(rand(1.8, 4.2), () => {
        if (active && !celebrating) blink(Math.random() < 0.2);
        scheduleBlink();
      }),
    );
  };

  // When nobody is moving a mouse, the robot looks around a little by itself.
  const scheduleGlance = () => {
    timers.push(
      gsap.delayedCall(rand(3.5, 7), () => {
        const pointerLive = performance.now() - pointer.lastMove < 2500;
        if (active && !pointerLive && !typing && !celebrating) {
          gsap
            .timeline()
            .to(v, {
              glanceX: rand(-0.7, 0.7),
              glanceY: rand(-0.35, 0.35),
              duration: 0.25,
              ease: "power2.out",
            })
            .to(
              v,
              { glanceX: 0, glanceY: 0, duration: 0.35, ease: "power2.inOut" },
              `>${rand(0.7, 1.4)}`,
            );
        }
        scheduleGlance();
      }),
    );
  };

  // ---- Working at the laptop ----------------------------------------------------------

  const endTyping = () => {
    if (!typing) return;
    typing.kill();
    typing = null;
    gsap
      .timeline()
      .to(v, { look: 0, scan: 0, tap: 0, glow: 0, duration: 0.35, ease: "power2.out" })
      .to(v, { nod: 0, nodY: 0, duration: 0.45, ease: "back.out(1.6)" }, 0);
  };

  const startTyping = () => {
    if (typing || celebrating) return;
    const tl = gsap.timeline({
      onComplete: () => {
        typing = null;
      },
    });
    typing = tl;

    // Look down at the screen.
    tl.to(v, { look: 1, duration: 0.5, ease: "power2.inOut" })
      .to(v, { nod: -3, nodY: 2.4, duration: 0.65, ease: "power2.inOut" }, 0)
      .to(v, { glow: 0.5, duration: 0.4, ease: "sine.out" }, 0.35);

    // Reading a line, then jumping back to the start of the next one.
    const lines = 4;
    for (let i = 0; i < lines; i++) {
      const at = 0.8 + i * 0.95;
      tl.fromTo(v, { scan: -2.4 }, { scan: 2.6, duration: 0.8, ease: "none" }, at);
    }

    // Keystrokes in bursts, each with a tiny jolt and a flicker of the screen.
    let t = 0.9;
    const end = 0.8 + lines * 0.95;
    while (t < end - 0.3) {
      const taps = Math.round(rand(3, 6));
      for (let i = 0; i < taps; i++) {
        tl.to(v, { tap: 0.9, duration: 0.04, ease: "power1.out" }, t)
          .to(v, { tap: 0, duration: 0.07, ease: "power1.in" }, t + 0.04)
          .to(v, { glow: rand(0.35, 0.8), duration: 0.05, ease: "none" }, t);
        t += rand(0.08, 0.16);
      }
      t += rand(0.25, 0.5);
    }

    // Look back up.
    tl.to(v, { glow: 0, duration: 0.4, ease: "sine.in" }, end)
      .to(v, { look: 0, scan: 0, tap: 0, duration: 0.4, ease: "power2.inOut" }, end + 0.05)
      .to(v, { nod: 0, nodY: 0, duration: 0.6, ease: "back.out(1.5)" }, end + 0.05)
      .call(() => blink(), undefined, end + 0.35);
  };

  const scheduleTyping = (firstDelay?: number, onLoad = false) => {
    timers.push(
      gsap.delayedCall(firstDelay ?? rand(16, 26), () => {
        // The very first run (on load) types even if a pointer is around, so the page opens with it.
        const pointerQuiet = onLoad || performance.now() - pointer.lastMove > 2200;
        if (active && pointerQuiet && !celebrating && !typing && !poking) startTyping();
        scheduleTyping(typing ? undefined : pointerQuiet ? undefined : 3);
      }),
    );
  };

  // ---- Celebration on CV download -----------------------------------------------------

  const burst = () => {
    const scale = clamp(rect.width / 190, 0.7, 1.7);
    confetti.forEach((el, i) => {
      const angle = gsap.utils.interpolate(-140, -30, (i + rand(-0.4, 0.4)) / confetti.length);
      const speed = rand(60, 150) * scale;
      const rad = (angle * Math.PI) / 180;
      const dx = Math.cos(rad) * speed * 1.05;
      const rise = Math.sin(rad) * speed; // negative, upward
      const fall = rand(60, 130) * scale;
      const dur = rand(1.0, 1.6);
      const spin = rand(-540, 540);
      gsap.set(el, { x: 0, y: 0, rotation: rand(0, 360), opacity: 0, scale: 0.4 });
      const tl = gsap.timeline({ delay: rand(0, 0.08) });
      tl.to(el, { opacity: 1, scale: 1, duration: 0.08, ease: "none" }, 0)
        .to(el, { x: dx, rotation: `+=${spin}`, duration: dur, ease: "power1.out" }, 0)
        .to(el, { y: rise, duration: dur * 0.42, ease: "power2.out" }, 0)
        .to(el, { y: rise + fall, duration: dur * 0.58, ease: "power2.in" }, dur * 0.42)
        .to(el, { opacity: 0, duration: dur * 0.3, ease: "none" }, dur * 0.7);
    });
  };

  const showPose = (celebratingPose: boolean) => {
    rest.style.opacity = celebratingPose ? "0" : "1";
    celebrate.style.opacity = celebratingPose ? "1" : "0";
  };

  const startCelebration = () => {
    if (celebrating || !active) return;
    if (typing) {
      typing.kill();
      typing = null;
      Object.assign(v, { look: 0, scan: 0, tap: 0, glow: 0, nod: 0, nodY: 0 });
    }
    rect = stack.getBoundingClientRect();

    const tl = gsap.timeline({
      onComplete: () => {
        celebrating = null;
      },
    });
    celebrating = tl;

    // Crouch, jump, swap the pose at take-off, land.
    tl.to(v, { squash: 1, duration: 0.12, ease: "power2.out" })
      .call(() => showPose(true))
      .to(v, { squash: 0, hop: 14, duration: 0.22, ease: "power2.out" })
      .call(burst, undefined, "<")
      .to(v, { hop: 0, duration: 0.24, ease: "power2.in" })
      .to(v, { squash: 0.8, duration: 0.07, ease: "power1.out" })
      .to(v, { squash: 0, duration: 0.3, ease: "elastic.out(1, 0.5)" });

    // Rock from side to side while the arm is up.
    tl.to(v, { rock: -1.4, duration: 0.28, ease: "sine.inOut" }, 0.62)
      .to(v, { rock: 1.4, duration: 0.56, ease: "sine.inOut", yoyo: true, repeat: 2 }, ">")
      .to(v, { rock: 0, duration: 0.28, ease: "sine.inOut" }, ">");

    // Back to the laptop with a small hop.
    tl.to(v, { hop: 5, duration: 0.14, ease: "power2.out" }, ">0.15")
      .call(() => showPose(false), undefined, "<0.05")
      .to(v, { hop: 0, duration: 0.18, ease: "power2.in" })
      .to(v, { squash: 0.5, duration: 0.06 })
      .to(v, { squash: 0, duration: 0.2, ease: "power2.out" });
  };

  // ---- A poke: the robot reacts when someone clicks it ---------------------------------

  const pokes: number[] = [];
  let poking: gsap.core.Timeline | null = null;

  const floatHearts = (count: number, scale: number) => {
    hearts.slice(0, count).forEach((el, i) => {
      const side = i === 1 ? 0 : i === 0 ? -1 : 1;
      gsap.killTweensOf(el);
      gsap.set(el, { x: side * 6, y: 0, rotation: side * 8, scale: 0.4, opacity: 0 });
      const tl = gsap.timeline({ delay: 0.1 + i * 0.12 });
      tl.to(el, { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(2)" }, 0)
        .to(
          el,
          {
            y: -(46 + i * 10) * scale,
            x: side * rand(14, 24) * scale,
            rotation: side * rand(10, 22),
            duration: 1.1,
            ease: "power1.out",
          },
          0,
        )
        .to(el, { opacity: 0, duration: 0.4, ease: "none" }, 0.7);
    });
  };

  const poke = () => {
    if (celebrating || !active) return;
    if (typing) endTyping();
    const now = performance.now();
    pokes.push(now);
    while (pokes.length && now - pokes[0]! > 2500) pokes.shift();
    // Poke it again and again and it gets more excited.
    const excitement = Math.min(1, (pokes.length - 1) / 3);
    const dir = pokes.length % 2 === 0 ? -1 : 1;
    const scale = clamp(rect.width / 190, 0.7, 1.7);

    poking?.kill();
    gsap.killTweensOf(v, "grow,squint,wiggle,poke");
    Object.assign(v, { grow: 0, squint: 0, wiggle: 0, poke: 0 });
    rect = stack.getBoundingClientRect();

    const tl = gsap.timeline({
      onComplete: () => {
        poking = null;
      },
    });
    poking = tl;

    // Surprise: eyes open wide and the head tips back a touch. The body stays put.
    tl.to(v, { grow: 1, poke: -1.6, wiggle: dir * -1.6, duration: 0.16, ease: "power2.out" });

    // Giggle: eyes squint into a smile and the head wobbles side to side.
    const wobble = 2.4 + excitement * 1.4;
    tl.to(v, { grow: 0, squint: 1, poke: 0, duration: 0.18, ease: "power2.out" }, 0.3)
      .to(v, { wiggle: dir * wobble, duration: 0.1, ease: "sine.inOut" }, 0.3)
      .to(
        v,
        { wiggle: -dir * wobble, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 3 },
        ">",
      )
      .to(v, { wiggle: 0, duration: 0.14, ease: "sine.out" }, ">")
      .to(v, { squint: 0, duration: 0.25, ease: "power2.inOut" }, ">0.1")
      .call(() => blink(), undefined, "<0.15");

    tl.call(() => floatHearts(excitement > 0.5 ? 3 : 2, scale), undefined, 0.28);
  };

  const onClick = (event: MouseEvent) => {
    const target = event.target;
    if (target instanceof Element && target.closest("[data-robot-celebrate]")) startCelebration();
  };

  // ---- Wire up ------------------------------------------------------------------------

  const observer = new IntersectionObserver(
    ([entry]) => {
      active = entry?.isIntersecting ?? true;
      if (active) markRectDirty();
    },
    { threshold: 0 },
  );
  observer.observe(root);

  const resize = new ResizeObserver(markRectDirty);
  resize.observe(root);

  if (fine) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
  }
  window.addEventListener("scroll", markRectDirty, { passive: true });
  document.addEventListener("click", onClick);
  hit.style.pointerEvents = "auto";
  hit.style.cursor = "pointer";
  hit.addEventListener("click", poke);
  gsap.ticker.add(render);

  // Decode the celebrating pose now so the swap never hitches.
  const celebratingImage = celebrate.querySelector("img");
  void celebratingImage?.decode().catch(() => undefined);

  scheduleBlink();
  scheduleGlance();
  scheduleTyping(0.9, true);

  return () => {
    gsap.ticker.remove(render);
    timers.forEach((timer) => timer.kill());
    typing?.kill();
    celebrating?.kill();
    gsap.killTweensOf(v);
    gsap.killTweensOf(confetti);
    observer.disconnect();
    resize.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    window.removeEventListener("scroll", markRectDirty);
    document.removeEventListener("click", onClick);
    hit.removeEventListener("click", poke);
    hit.style.pointerEvents = "";
    hit.style.cursor = "";
    poking?.kill();
    gsap.killTweensOf(hearts);
    for (const el of [stack, head, eyeLeft, eyeRight]) el.style.transform = "";
    glow.style.opacity = "0";
    shadow.style.opacity = "";
    showPose(false);
  };
}
