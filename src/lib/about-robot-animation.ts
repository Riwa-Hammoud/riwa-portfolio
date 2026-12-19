import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animation for the standing robot in the About section (AboutRobot).
 *
 * The robot is one flat image, so the whole image moves. Four nested wrappers each own a
 * different set of properties, which keeps the animations from fighting over one transform:
 *   enter  - the peekaboo entrance (x, rotation, y, squash), played once
 *   idle   - breathing and weight shifts (y, x, scaleY, rotation), loops after the entrance
 *   react  - hover tilt and click bounce (x, y, rotation, scaleY), short one-shot timelines
 * Only transforms change, so nothing repaints. gsap.matchMedia reverts every tween,
 * timeline and ScrollTrigger created inside it, which is the whole cleanup story.
 */

/** The entrance plays once per page visit, even if the home page is remounted. */
let entrancePlayed = false;

const ORIGIN_BOTTOM = "50% 100%";

export function startAboutRobot(root: HTMLElement): () => void {
  const part = (name: string) => {
    const el = root.querySelector<HTMLElement>(`[data-about-robot-part="${name}"]`);
    if (!el) throw new Error(`About robot part "${name}" is missing`);
    return el;
  };
  const enter = part("enter");
  const idle = part("idle");
  const react = part("react");
  const trigger = root.closest("section") ?? root;

  const mm = gsap.matchMedia();

  mm.add(
    {
      motion: "(prefers-reduced-motion: no-preference)",
      mobile: "(max-width: 767px)",
    },
    (context) => {
      if (!context.conditions?.motion) return;
      const mobile = Boolean(context.conditions.mobile);
      const touchOnly = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      gsap.set([enter, idle, react], { transformOrigin: ORIGIN_BOTTOM });

      let idleTl: gsap.core.Timeline | null = null;
      let reaction: gsap.core.Timeline | null = null;
      let ready = false;

      /* ---------- Idle: breathing with natural pauses ---------- */
      const startIdle = () => {
        idleTl?.kill();
        const tl = gsap.timeline({ repeat: -1, defaults: { ease: "sine.inOut" } });
        const breathe = () => {
          tl.to(idle, { y: -3, scaleY: 1.012, duration: 1.7 })
            .to(idle, { y: 0, scaleY: 1, duration: 2 })
            .to({}, { duration: 1.2 }); // pause
        };
        breathe();
        if (!mobile) {
          // Tiny weight shift: lean onto one side, hold, settle back.
          tl.to(idle, { x: 3, rotation: 0.9, duration: 1 })
            .to({}, { duration: 0.9 })
            .to(idle, { x: 0, rotation: 0, duration: 1.2 })
            .to({}, { duration: 2.2 });
        }
        breathe();
        breathe();
        if (!mobile) {
          tl.to(idle, { x: -2.5, rotation: -0.7, duration: 1 })
            .to({}, { duration: 0.8 })
            .to(idle, { x: 0, rotation: 0, duration: 1.1 })
            .to({}, { duration: 2.6 });
        }
        idleTl = tl;
      };

      /* ---------- Reactions ---------- */
      /* Stops whatever reaction is running before the next one is built, so two never overlap. */
      const play = (build: () => gsap.core.Timeline) => {
        reaction?.kill();
        gsap.killTweensOf(react);
        reaction = build();
      };

      const onEnter = (event: PointerEvent) => {
        if (!ready || event.pointerType !== "mouse") return;
        play(() =>
          gsap
            .timeline()
            .to(react, { rotation: 5, x: 3, duration: 0.45, ease: "sine.out" })
            .to(react, { rotation: 0, x: 0, duration: 0.9, ease: "elastic.out(1, 0.6)" }, "+=0.45"),
        );
      };

      const onClick = () => {
        if (!ready) return;
        play(() =>
          gsap
            .timeline()
            .to(react, {
              y: -14,
              scaleY: 1.04,
              rotation: 0,
              x: 0,
              duration: 0.2,
              ease: "power2.out",
            })
            .to(react, { y: 0, scaleY: 0.95, duration: 0.18, ease: "power2.in" })
            .to(react, { scaleY: 1, duration: 0.55, ease: "elastic.out(1, 0.5)" }),
        );
      };

      /* ---------- Entrance: peekaboo ---------- */
      const finishEntrance = () => {
        gsap.set(enter, { clearProps: "transform" });
        root.style.clipPath = "";
        ready = true;
        startIdle();
      };

      const width = enter.offsetWidth;
      /* On a phone the container is a narrow centred box, so the robot hides behind the screen
         edge instead. Elsewhere it hides behind the left edge of its own column. */
      const edge = mobile ? root.getBoundingClientRect().left : 0;
      const hiddenX = -(edge + width * 0.82);
      const peekX = -(edge + width * 0.5);

      if (entrancePlayed) {
        root.setAttribute("data-ready", "");
        finishEntrance();
      } else {
        root.style.clipPath = `inset(-40px -40px -40px ${-edge}px)`;
        gsap.set(enter, { x: hiddenX, rotation: 0 });
        root.setAttribute("data-ready", "");

        const tl = gsap
          .timeline({
            paused: true,
            onComplete: () => {
              entrancePlayed = true;
              finishEntrance();
            },
          })
          // Slowly peek in, leaning sideways to check who is there.
          .to(enter, { x: peekX, rotation: mobile ? 4 : 7, duration: 1.5, ease: "power2.out" })
          // A short look around.
          .to(enter, { rotation: mobile ? 1.5 : 3, duration: 0.5, ease: "sine.inOut" })
          .to({}, { duration: 0.25 })
          // Step into place.
          .to(enter, { x: 0, rotation: 0, duration: 0.95, ease: "power3.out" })
          // Land with a tiny hop and squash.
          .to(enter, { y: -9, scaleY: 1.02, duration: 0.17, ease: "power2.out" })
          .to(enter, { y: 0, scaleY: 0.97, scaleX: 1.015, duration: 0.2, ease: "power2.in" })
          .to(enter, { scaleY: 1, scaleX: 1, duration: 0.6, ease: "elastic.out(1, 0.45)" });

        ScrollTrigger.create({
          trigger,
          start: "top 70%",
          once: true,
          onEnter: () => {
            tl.play();
          },
        });
      }

      if (!touchOnly) react.addEventListener("pointerenter", onEnter);
      react.addEventListener("click", onClick);

      return () => {
        react.removeEventListener("pointerenter", onEnter);
        react.removeEventListener("click", onClick);
        root.style.clipPath = "";
        gsap.killTweensOf([enter, idle, react]);
        gsap.set([enter, idle, react], { clearProps: "all" });
      };
    },
  );

  return () => mm.revert();
}
