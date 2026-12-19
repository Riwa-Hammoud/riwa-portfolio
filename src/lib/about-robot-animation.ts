import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_ROBOT_EXPRESSIONS, type AboutRobotExpression } from "./about-robot-config";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animation for the standing robot in the About section (AboutRobot).
 *
 * The robot is stacked layers (body, arms, head, five eye expressions). Every motion owns its
 * own wrapper element, so two animations never fight over one transform:
 *   enter   the peekaboo entrance (x, rotation, hop and squash), played once per visit
 *   idle    breathing and weight shifts of the whole figure
 *   react   hover lean and click hop
 *   head    where the head points (follows the gaze, lags behind the eyes)
 *   tilt    head tilts: entrance lean, curious tilt, hover tilt
 *   arm-*   breathing sway, and arm-*-fx for follow-through after a hop
 *   eyes    where the pupils look; the expression layers swap for blinks and moods
 * Motion principles: the eyes lead and the head follows a beat later, arms and head lag the
 * body and overshoot a little, every move starts with a small wind-up, and nothing repeats on
 * a fixed beat. Sizes are percentages of the robot, so it behaves the same at every width.
 * gsap.matchMedia reverts what it created; timers and listeners are cleaned up by hand.
 */

/** The entrance plays once per page visit, even if the home page is remounted. */
let entrancePlayed = false;

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Where the robot looks when nothing else is going on: a little toward the story text. */
const REST_GAZE = { x: 0.25, y: 0 };
/** How long the pointer must be still before the robot goes back to its own glances. */
const POINTER_QUIET_MS = 3000;

export function startAboutRobot(root: HTMLElement): () => void {
  const part = (name: string) => {
    const el = root.querySelector<HTMLElement>(`[data-about-robot-part="${name}"]`);
    if (!el) throw new Error(`About robot part "${name}" is missing`);
    return el;
  };
  const enter = part("enter");
  const idle = part("idle");
  const react = part("react");
  const armLeft = part("arm-left");
  const armLeftFx = part("arm-left-fx");
  const armRight = part("arm-right");
  const armRightFx = part("arm-right-fx");
  const head = part("head");
  const tilt = part("tilt");
  const eyes = part("eyes");
  const trigger = root.closest("section") ?? root;

  const faces = Object.fromEntries(
    ABOUT_ROBOT_EXPRESSIONS.map((name) => [
      name,
      root.querySelector<HTMLElement>(`[data-about-robot-face="${name}"]`),
    ]),
  ) as Record<AboutRobotExpression, HTMLElement | null>;

  const rigs = [enter, idle, react, armLeft, armLeftFx, armRight, armRightFx, head, tilt, eyes];
  const mm = gsap.matchMedia();

  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      mobile: "(max-width: 767px)",
    },
    (context) => {
      if (!context.conditions?.motion) return;
      const mobile = Boolean(context.conditions.mobile);
      const mouseAvailable = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      let alive = true;
      let ready = false; // the entrance has finished
      let busy = false; // a hover or click reaction is running
      let inView = false;
      let lastPointerMove = -Infinity;
      let reaction: gsap.core.Timeline | null = null;
      let idleRun = 0;
      let idleTl: gsap.core.Timeline | null = null;
      let look: (nx: number, ny: number) => void = () => {};
      const running = new Set<gsap.core.Animation>();

      const track = <T extends gsap.core.Animation>(animation: T): T => {
        running.add(animation);
        return animation;
      };
      /** A delayed call that is cancelled with everything else when the robot is torn down. */
      const later = (delay: number, fn: () => void) =>
        track(
          gsap.delayedCall(delay, () => {
            if (alive) fn();
          }),
        );

      /* ---------- Eyes: expression layers ---------- */
      let face: AboutRobotExpression = "open"; // the current mood, blinks come back to it
      const showFace = (name: AboutRobotExpression) => {
        for (const key of ABOUT_ROBOT_EXPRESSIONS) {
          const el = faces[key];
          if (el) el.style.opacity = key === name ? "1" : "0";
        }
      };
      const setMood = (name: AboutRobotExpression) => {
        face = name;
        showFace(name);
      };
      const blink = () => {
        if (face !== "open" && face !== "thinking") return;
        track(
          gsap
            .timeline()
            .call(() => face !== "surprised" && face !== "closed" && showFace("half"), [], 0)
            .call(() => face !== "surprised" && face !== "closed" && showFace("closed"), [], 0.05)
            .call(() => face !== "surprised" && face !== "closed" && showFace("half"), [], 0.14)
            .call(() => showFace(face), [], 0.2),
        );
      };
      const scheduleBlink = () =>
        later(rand(2.4, 5.8), () => {
          blink();
          if (Math.random() < 0.18) later(0.34, blink); // now and then a double blink
          scheduleBlink();
        });

      /* ---------- Gaze: eyes lead, head follows a beat later ---------- */
      const setupLook = () => {
        const eyeX = gsap.quickTo(eyes, "xPercent", { duration: 0.16, ease: "power3.out" });
        const eyeY = gsap.quickTo(eyes, "yPercent", { duration: 0.16, ease: "power3.out" });
        const headX = gsap.quickTo(head, "xPercent", { duration: 0.8, ease: "power2.out" });
        const headTurn = gsap.quickTo(head, "rotation", { duration: 0.9, ease: "power2.out" });
        look = (nx, ny) => {
          eyeX(nx * 1.7);
          eyeY(ny * 0.7);
          headX(nx * 0.5);
          headTurn(nx * 2.4);
        };
        look(REST_GAZE.x, REST_GAZE.y);
      };

      const pointerQuiet = () => performance.now() - lastPointerMove > POINTER_QUIET_MS;
      const scheduleGlance = () =>
        later(rand(2.5, 5.5), () => {
          if (!busy && pointerQuiet()) {
            if (Math.random() < 0.6) {
              look(rand(-0.9, 0.9), rand(-0.5, 0.4));
              later(rand(0.7, 1.8), () => {
                if (!busy && pointerQuiet()) look(REST_GAZE.x, REST_GAZE.y);
              });
            } else {
              look(REST_GAZE.x, REST_GAZE.y);
            }
          }
          scheduleGlance();
        });

      const onPointerMove = (event: PointerEvent) => {
        if (!ready || !inView || event.pointerType !== "mouse") return;
        const box = head.getBoundingClientRect();
        const nx = clamp(
          (event.clientX - (box.left + box.width * 0.5)) / (window.innerWidth * 0.45),
          -1,
          1,
        );
        const ny = clamp(
          (event.clientY - (box.top + box.height * 0.4)) / (window.innerHeight * 0.45),
          -1,
          1,
        );
        lastPointerMove = performance.now();
        look(nx * 0.9, ny * 0.8);
      };

      /* ---------- Idle: breathing with natural pauses ---------- */
      const relax = () => {
        const settle = { duration: 0.35, ease: "sine.out", overwrite: "auto" } as const;
        gsap.to([idle, armLeft, armRight], { scaleY: 1, xPercent: 0, rotation: 0, ...settle });
        // The head's sideways turn belongs to the gaze, so only its bob is reset here.
        gsap.to(head, { yPercent: 0, ...settle });
        gsap.to(tilt, { rotation: 0, ...settle });
      };

      const startIdle = () => {
        const run = ++idleRun;
        const step = () => {
          if (run !== idleRun || !alive) return;
          const roll = Math.random();
          const tl = track(gsap.timeline({ defaults: { ease: "sine.inOut" } }));
          const inhale = rand(1.7, 2.1);
          const exhale = rand(2.1, 2.7);

          if (roll < 0.62 || mobile) {
            // Breathing: the chest rises first, head and arms follow a beat behind.
            tl.to(idle, { scaleY: 1.008, duration: inhale }, 0)
              .to(head, { yPercent: -0.3, duration: inhale }, 0.1)
              .to(armLeft, { rotation: -0.9, duration: inhale }, 0.16)
              .to(armRight, { rotation: 0.8, duration: inhale }, 0.2)
              .to(idle, { scaleY: 1, duration: exhale }, inhale)
              .to(head, { yPercent: 0, duration: exhale }, inhale + 0.1)
              .to(armLeft, { rotation: 0, duration: exhale }, inhale + 0.16)
              .to(armRight, { rotation: 0, duration: exhale }, inhale + 0.2);
          } else if (roll < 0.82) {
            // Weight shift: lean onto one foot, head counter-balances, then settle.
            const side = Math.random() < 0.5 ? -1 : 1;
            tl.to(idle, { xPercent: side * 0.6, rotation: side * 0.8, duration: 1.1 }, 0)
              .to(tilt, { rotation: -side * 1.2, duration: 1.3 }, 0.15)
              .to(armRight, { rotation: side * 1.4, duration: 1.2 }, 0.25)
              .to({}, { duration: rand(0.6, 1.4) })
              .to(idle, { xPercent: 0, rotation: 0, duration: 1.3 })
              .to(tilt, { rotation: 0, duration: 1.4 }, "<0.1")
              .to(armRight, { rotation: 0, duration: 1.3 }, "<");
          } else {
            // Curious head tilt toward something, eyes get there first.
            const side = Math.random() < 0.5 ? -1 : 1;
            tl.call(() => look(side * 0.8, -0.15), [], 0)
              .to(tilt, { rotation: side * 4.5, duration: 0.9, ease: "power2.out" }, 0.15)
              .to({}, { duration: rand(0.9, 1.8) })
              .call(() => look(REST_GAZE.x, REST_GAZE.y))
              .to(tilt, { rotation: 0, duration: 1.2, ease: "power2.inOut" }, "+=0.15");
          }
          idleTl = tl;
          tl.eventCallback("onComplete", () => later(rand(0.5, 2.2), step));
        };
        step();
      };
      const stopIdle = () => {
        idleRun++;
        idleTl?.kill();
        idleTl = null;
        relax();
      };
      const resumeIdle = () => {
        busy = false;
        later(rand(0.8, 1.6), () => {
          if (!busy) startIdle();
        });
      };

      /* ---------- Reactions ---------- */
      const begin = () => {
        busy = true;
        stopIdle();
        reaction?.kill();
        reaction = null;
      };

      const onHover = (event: PointerEvent) => {
        if (!ready || busy || event.pointerType !== "mouse") return;
        begin();
        setMood("thinking");
        reaction = track(
          gsap
            .timeline({ defaults: { overwrite: "auto" }, onComplete: resumeIdle })
            // The body leans first, the head tilts a beat later and goes a little further.
            .to(react, { rotation: 1.4, xPercent: 0.5, duration: 0.5, ease: "power2.out" }, 0)
            .to(tilt, { rotation: 7, duration: 0.6, ease: "power2.out" }, 0.08)
            .to({}, { duration: 1.1 })
            .to(tilt, { rotation: 0, duration: 1.2, ease: "elastic.out(1, 0.55)" })
            .to(react, { rotation: 0, xPercent: 0, duration: 0.9, ease: "power3.inOut" }, "<0.1")
            .call(() => setMood("open"), [], "<0.4"),
        );
      };

      const onClick = () => {
        if (!ready) return;
        begin();
        setMood("surprised");
        reaction = track(
          gsap
            .timeline({
              defaults: { overwrite: "auto" },
              onComplete: () => {
                setMood("open");
                resumeIdle();
              },
            })
            // Crouch, spring up with a happy squint, land, and let the arms flap after the body.
            .to(
              react,
              {
                scaleY: 0.96,
                scaleX: 1.015,
                rotation: 0,
                xPercent: 0,
                duration: 0.14,
                ease: "power1.in",
              },
              0.08,
            )
            .to(head, { yPercent: 0.5, duration: 0.14, ease: "power1.in" }, 0.08)
            .call(() => setMood("closed"), [], 0.22)
            .to(
              react,
              { yPercent: -2.6, scaleY: 1.035, scaleX: 0.99, duration: 0.22, ease: "power2.out" },
              0.22,
            )
            .to(head, { yPercent: -0.4, duration: 0.2, ease: "power2.out" }, 0.28)
            .to(tilt, { rotation: -3, duration: 0.24, ease: "power2.out" }, 0.26)
            .to(armLeftFx, { rotation: 3.5, duration: 0.22, ease: "power2.out" }, 0.3)
            .to(armRightFx, { rotation: -5, duration: 0.22, ease: "power2.out" }, 0.3)
            .to(react, {
              yPercent: 0,
              scaleY: 0.95,
              scaleX: 1.02,
              duration: 0.17,
              ease: "power2.in",
            })
            .to(head, { yPercent: 0.4, duration: 0.17, ease: "power2.in" }, "<")
            .to(react, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1, 0.45)" })
            .to(head, { yPercent: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" }, "<")
            .to(
              [armLeftFx, armRightFx, tilt],
              { rotation: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" },
              "<",
            )
            .call(() => setMood("open"), [], "<0.3"),
        );
      };

      /* ---------- Entrance: peekaboo ---------- */
      const startLife = () => {
        ready = true;
        root.style.clipPath = "";
        gsap.set(enter, { clearProps: "transform,translate,rotate,scale" });
        setupLook();
        startIdle();
        scheduleBlink();
        scheduleGlance();
      };

      const width = enter.offsetWidth;
      /* On a phone the container is a narrow centred box, so the robot hides behind the screen
         edge instead. Elsewhere it hides behind the left edge of its own column. */
      const edge = mobile ? root.getBoundingClientRect().left : 0;
      const hiddenX = -(edge + width * 0.82);
      const peekX = -(edge + width * 0.5);

      if (entrancePlayed) {
        root.setAttribute("data-ready", "");
        startLife();
      } else {
        root.style.clipPath = `inset(-40px -40px -40px ${-edge}px)`;
        gsap.set(enter, { x: hiddenX });
        gsap.set(eyes, { xPercent: 1.7, yPercent: -0.2 });
        root.setAttribute("data-ready", "");

        const lean = mobile ? 0.65 : 1;
        const tl = track(
          gsap.timeline({
            paused: true,
            onComplete: () => {
              entrancePlayed = true;
              startLife();
            },
          }),
        );
        tl
          // Slowly peek in. The head leans further than the body and arrives a beat later.
          .to(enter, { x: peekX, rotation: 6 * lean, duration: 1.7, ease: "power2.out" }, 0.25)
          .to(tilt, { rotation: 9 * lean, duration: 1.5, ease: "power2.out" }, 0.45)
          // Eyes check the room: toward the viewer, back to the text, then a blink.
          .to(eyes, { xPercent: -1.6, yPercent: 0.4, duration: 0.14, ease: "power3.out" }, 1.25)
          .to(eyes, { xPercent: 1.4, yPercent: -0.3, duration: 0.14, ease: "power3.out" }, 1.95)
          .call(blink, [], 2.25)
          // Wind up, then step into place. The head overshoots past upright and settles.
          .to(enter, { x: peekX - width * 0.035, duration: 0.22, ease: "power1.inOut" }, 2.7)
          .to(tilt, { rotation: 11 * lean, duration: 0.22, ease: "power1.inOut" }, 2.7)
          .to(
            eyes,
            { xPercent: REST_GAZE.x * 1.7, yPercent: 0, duration: 0.2, ease: "power3.out" },
            2.8,
          )
          .to(enter, { x: 0, rotation: 0, duration: 1, ease: "power3.out" }, 2.92)
          .to(tilt, { rotation: 0, duration: 1.2, ease: "back.out(2.4)" }, 3.0)
          // Land with a small hop and squash; arms and head follow through.
          .to(enter, { yPercent: -1.8, scaleY: 1.02, duration: 0.17, ease: "power2.out" }, ">-0.05")
          .to(armLeftFx, { rotation: 3, duration: 0.17, ease: "power2.out" }, "<")
          .to(armRightFx, { rotation: -4, duration: 0.17, ease: "power2.out" }, "<")
          .to(enter, { yPercent: 0, scaleY: 0.96, scaleX: 1.02, duration: 0.18, ease: "power2.in" })
          .to(head, { yPercent: 0.6, duration: 0.18, ease: "power2.in" }, "<")
          .to(enter, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1, 0.45)" })
          .to(head, { yPercent: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" }, "<")
          .to(
            [armLeftFx, armRightFx],
            { rotation: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" },
            "<",
          )
          .call(blink, [], "<0.5")
          .to({}, { duration: 0.2 });

        ScrollTrigger.create({
          trigger,
          start: "top 70%",
          once: true,
          onEnter: () => {
            tl.play();
          },
        });
      }

      ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          inView = self.isActive;
        },
      });

      if (mouseAvailable) {
        react.addEventListener("pointerenter", onHover);
        window.addEventListener("pointermove", onPointerMove, { passive: true });
      }
      react.addEventListener("click", onClick);

      return () => {
        alive = false;
        react.removeEventListener("pointerenter", onHover);
        react.removeEventListener("click", onClick);
        window.removeEventListener("pointermove", onPointerMove);
        running.forEach((animation) => animation.kill());
        running.clear();
        reaction?.kill();
        gsap.killTweensOf(rigs);
        gsap.set(rigs, { clearProps: "transform,translate,rotate,scale" });
        root.style.clipPath = "";
        for (const key of ABOUT_ROBOT_EXPRESSIONS) faces[key]?.style.removeProperty("opacity");
      };
    },
  );

  return () => mm.revert();
}
