import { PortraitLight } from "./PortraitLight";
import { useEffect, useRef } from "react";

export function Portrait() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current!;
    const hero = host.closest("section")!;
    let cancelled = false;
    let cleanup = () => {};
    // Keep the static photograph visible while the shared animation bundle loads.
    void import("gsap")
      .then(({ gsap }) => {
        if (cancelled) return;
        const motion = gsap.matchMedia();
        motion.add(
          "(prefers-reduced-motion: no-preference)",
          () => {
            const subject = host.querySelector(".subject")!;
            const light = host.querySelector(".light")!;
            const drift = host.querySelector(".drift")!;
            const float = gsap.to(drift, {
              y: -4,
              rotationZ: 0.12,
              duration: 4.8,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
            const observer = new IntersectionObserver(([entry]) => {
              float.paused(!entry.isIntersecting);
            });
            observer.observe(host);
            const ease = { duration: 0.9, ease: "power3.out" };
            const turn = gsap.quickTo(subject, "rotationY", ease);
            const tilt = gsap.quickTo(subject, "rotationX", ease);
            const slide = gsap.quickTo(subject, "x", ease);
            const rise = gsap.quickTo(subject, "y", ease);
            const glow = gsap.quickTo(light, "x", { ...ease, duration: 1.3 });
            const depth = gsap.quickTo(drift, "x", ease);
            const scroll = gsap.quickTo(host, "y", {
              duration: 0.5,
              ease: "power2.out",
            });
            function steer(x: number, y: number) {
              turn(1.5 * x);
              tilt(-1 * y);
              slide(7 * x);
              rise(4 * y);
              glow(-15 * x);
              depth(2 * x);
            }
            function move(event: PointerEvent) {
              const box = hero.getBoundingClientRect();
              steer(
                (2 * (event.clientX - box.left)) / box.width - 1,
                (2 * (event.clientY - box.top)) / box.height - 1,
              );
            }
            function reset() {
              steer(0, 0);
            }
            function release(e: PointerEvent) {
              if (e.pointerType !== "mouse") reset();
            }
            let lastProgress = -1;
            function sync() {
              const progress = Math.min(
                1,
                Math.max(0, window.scrollY / hero.offsetHeight),
              );
              if (progress === lastProgress) return;
              lastProgress = progress;
              scroll(-18 * progress);
            }
            sync();
            window.addEventListener("scroll", sync, { passive: true });
            hero.addEventListener("pointermove", move, { passive: true });
            hero.addEventListener("pointerdown", move, { passive: true });
            hero.addEventListener("pointerleave", reset);
            hero.addEventListener("pointercancel", reset);
            hero.addEventListener("pointerup", release);
            return () => {
              observer.disconnect();
              window.removeEventListener("scroll", sync);
              hero.removeEventListener("pointermove", move);
              hero.removeEventListener("pointerdown", move);
              hero.removeEventListener("pointerleave", reset);
              hero.removeEventListener("pointercancel", reset);
              hero.removeEventListener("pointerup", release);
            };
          },
          host,
        );
        cleanup = () => motion.revert();
      })
      .catch(() => {
        /* The still portrait needs no animation runtime. */
      });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);
  return (
    <div className="portrait" ref={root}>
      <svg className="portrait-filters" aria-hidden="true">
        <defs>
          <filter id="portrait-detail" colorInterpolationFilters="sRGB">
            {/* Lift midtones while holding the suit's blacks and the brightest highlights. */}
            <feComponentTransfer result="lit">
              <feFuncR
                type="table"
                tableValues="0 .15 .315 .48 .635 .76 .86 .938 1"
              />
              <feFuncG
                type="table"
                tableValues="0 .15 .315 .48 .635 .76 .86 .938 1"
              />
              <feFuncB
                type="table"
                tableValues="0 .15 .315 .48 .635 .76 .86 .938 1"
              />
            </feComponentTransfer>
            {/* Keep sharpening local to avoid broad halos along the suit and hair. */}
            <feGaussianBlur in="lit" stdDeviation="1.15" result="soft" />
            <feComposite
              in="lit"
              in2="soft"
              operator="arithmetic"
              k2="1.68"
              k3="-0.68"
            />
          </filter>
        </defs>
      </svg>
      <div className="light">
        <PortraitLight />
      </div>
      <div className="drift">
        <div className="subject">
          <div className="photo-crop">
            <img
              src="/images/vikash.jpeg"
              width="960"
              height="1280"
              alt="Vikash wearing a black suit"
              fetchPriority="high"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
