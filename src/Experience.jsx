import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { drawField } from "./voxel.mjs";

gsap.registerPlugin(ScrollTrigger);

export function HeroMotion({ paused, dark }) {
  const canvas = useRef(null);
  const elapsed = useRef(0);
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const pointer = { x: 0, y: 0, power: 0 };
    let w,
      h,
      last = 0,
      id,
      visible = true,
      goal = 0;
    function paint() {
      const progress = paused
        ? 0
        : Math.max(0, Math.min(1, -el.getBoundingClientRect().top / h));
      drawField(ctx, w, h, elapsed.current, pointer, progress, dark);
    }
    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    }
    function animate(now) {
      if (now - last >= 1000 / 40) {
        elapsed.current += Math.min(0.06, (now - last) / 1000);
        last = now;
        pointer.power += (goal - pointer.power) * 0.18;
        paint();
      }
      id = requestAnimationFrame(animate);
    }
    function run() {
      cancelAnimationFrame(id);
      if (visible && !paused && !document.hidden)
        id = requestAnimationFrame(animate);
    }
    function move(e) {
      const rect = el.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      goal = 1;
    }
    function leave() {
      goal = 0;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    const size = new ResizeObserver(resize);
    resize();
    run();
    size.observe(el);
    observer.observe(el);
    document.addEventListener("visibilitychange", run);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(id);
      document.removeEventListener("visibilitychange", run);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [paused, dark]);
  return (
    <div className="field">
      <canvas
        ref={canvas}
        role="img"
        aria-label="Orange blocks forming Ai, UX and UI"
      />
    </div>
  );
}
// Draw isometric columns in depth order, with a travelling wave across the grid.
export function Wave({ paused, dark }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    let id,
      last = -Infinity;
    function draw(time) {
      if (time - last < 32) {
        id = requestAnimationFrame(draw);
        return;
      }
      last = time;
      ctx.clearRect(0, 0, 1200, 340);
      function face(color, ...points) {
        ctx.fillStyle = color;
        ctx.beginPath();
        points.forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.closePath();
        ctx.fill();
      }
      for (let j = 0; j < 10; j++)
        for (let i = 0; i < 60; i++) {
          const x = 110 + i * 18 - j * 9,
            y = 70 + i * 2.6 + j * 9;
          const k =
            (Math.sin(i * 0.29 + j * 0.5 - time * 0.0032) + 1) * 0.36 +
            (Math.sin(i * 3.7 + j * 6.8 + time * 0.0019) + 1) * 0.12;
          const h = 9 + k * 54,
            b = y - h,
            l = dark ? 26 + k * 39 : 92 - k * 33;
          face(
            "hsl(28 56% " + (l - 10) + "%)",
            [x - 8, b + 8],
            [x + 9, b + 11],
            [x + 9, y + 11],
            [x - 8, y + 8],
          );
          face(
            "hsl(20 67% " + (l - 21) + "%)",
            [x + 9, b + 11],
            [x + 17, b + 3],
            [x + 17, y + 3],
            [x + 9, y + 11],
          );
          face(
            "hsl(35 100% " + l + "%)",
            [x, b],
            [x + 17, b + 3],
            [x + 9, b + 11],
            [x - 8, b + 8],
          );
        }
      if (!paused) id = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id);
      if (entry.isIntersecting) {
        last = -Infinity;
        draw(performance.now());
      }
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
    };
  }, [paused, dark]);
  return <canvas ref={ref} width="1200" height="340" aria-hidden="true" />;
}

// Animate only while the page opts into motion. All content defaults to visible.
export function useMotion(paused) {
  useLayoutEffect(() => {
    if (paused) return;
    const root = document.querySelector("#home");
    const listeners = new AbortController();
    const signal = listeners.signal;
    const resets = [];
    const context = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.82 },
      });
      intro
        .from(
          "header .bar",
          { opacity: 0, y: -12, clearProps: "opacity,transform" },
          0,
        )
        .from(".hero small", { opacity: 0, y: 10 }, 0.08)
        .from(
          ".hero .revealWord",
          {
            yPercent: 112,
            rotation: 3,
            stagger: 0.045,
            duration: 0.82,
            ease: "power4.out",
          },
          0.12,
        )
        .from(
          ".field",
          {
            scale: 0.93,
            rotation: 4,
            opacity: 0,
            duration: 1.1,
            clearProps: "transform,opacity",
          },
          0.16,
        )
        .from(
          ".hero p,.hero .btn",
          { opacity: 0, y: 18, stagger: 0.08, clearProps: "opacity,transform" },
          0.49,
        );
      gsap.to(".reading", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });
      // Two-way scroll reveals. Inactive elements are never removed from the tab order.
      const groups = [
        ".sectionHead",
        ".archive",
        ".dark .split",
        "#tools",
        ".about",
        ".numbers",
        "figure",
        "#faq",
        "footer .wrap",
      ];
      for (const group of groups) {
        const target = root.querySelector(group);
        const nodes = target.querySelectorAll(
          "small:not(.demo *):not(.toolstage *),.archiveRow,.steps button,.demo,.toolbox button,.toolstage,.portrait,.about p,.numbers>div,blockquote,figcaption,.question,.contactRow,.foot",
        );
        if (!nodes.length) continue;
        gsap.fromTo(
          nodes,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.76,
            stagger: 0.055,
            ease: "power3.out",
            scrollTrigger: {
              trigger: target,
              start: "top 94%",
              end: "bottom top",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
      // Scrub a small distance on exit so reversing the scroll restores position immediately.
      for (const target of root.querySelectorAll(
        ".hero,.sectionHead,.archive,.about,figure,.numbers,.demo,.toolstage,#faq",
      )) {
        gsap.to(target, {
          yPercent: -4,
          filter: "opacity(0.12)",
          ease: "none",
          scrollTrigger: {
            trigger: target,
            start: "bottom 16%",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      for (const title of root.querySelectorAll("h2")) {
        gsap.from(title.querySelectorAll(".revealWord"), {
          yPercent: 112,
          rotation: 2,
          stagger: 0.057,
          duration: 0.86,
          ease: "power4.out",
          scrollTrigger: {
            trigger: title,
            start: "top 93%",
            toggleActions: "play none none reverse",
          },
        });
      }
      gsap.fromTo(
        ".portrait img",
        { yPercent: 5, scale: 1.13 },
        {
          yPercent: -3,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".portrait",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
      gsap.fromTo(
        ".dark",
        { backgroundPosition: "50% 0%" },
        {
          backgroundPosition: "50% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".dark",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.fromTo(
        "footer canvas",
        { yPercent: 18 },
        {
          yPercent: -3,
          ease: "none",
          scrollTrigger: {
            trigger: "footer",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.6,
          },
        },
      );
      for (const el of root.querySelectorAll(".count")) {
        const text = el.textContent;
        const n = { value: 0 };
        gsap.to(n, {
          value: Number(text),
          duration: 1.25,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
          onUpdate: () => {
            el.textContent = n.value.toFixed(text.includes(".") ? 1 : 0);
          },
        });
        resets.push(() => {
          el.textContent = text;
        });
      }

      const quote = root.querySelector("blockquote");
      gsap.fromTo(
        quote.querySelectorAll("span"),
        { opacity: 0.58, y: 6 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.075,
          duration: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: quote,
            start: "top 85%",
            end: "bottom 55%",
            scrub: 0.35,
          },
        },
      );
      gsap.from(".stockGraph .track", {
        scaleY: 0,
        transformOrigin: "bottom",
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stockGraph",
          start: "top 93%",
          toggleActions: "play none none reverse",
        },
      });
      gsap.fromTo(
        ".archiveRow strong",
        { x: -12 },
        {
          x: 0,
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".archive",
            start: "top 90%",
            end: "center 65%",
            scrub: 0.45,
          },
        },
      );
      const pointer = root.querySelector(".pointer");
      const fine = matchMedia("(hover:hover) and (pointer:fine)");
      const cursorX = gsap.quickTo(pointer, "x", {
        duration: 0.16,
        ease: "power3.out",
      });
      const cursorY = gsap.quickTo(pointer, "y", {
        duration: 0.16,
        ease: "power3.out",
      });
      const hide = () => pointer.classList.remove("show");
      window.addEventListener("scroll", hide, { passive: true, signal });
      document.addEventListener(
        "pointermove",
        (e) => {
          if (
            !fine.matches ||
            e.pointerType === "touch" ||
            !e.target.closest("[data-preview]")
          )
            return hide();
          cursorX(e.clientX);
          cursorY(e.clientY);
          pointer.classList.add("show");
        },
        { signal },
      );
      document.addEventListener("pointerleave", hide, { signal });
      resets.push(hide);
      for (const button of root.querySelectorAll(".btn,.contactRow button")) {
        const dx = gsap.quickTo(button, "x", { duration: 0.3 });
        const dy = gsap.quickTo(button, "y", { duration: 0.3 });
        button.addEventListener(
          "pointermove",
          (e) => {
            if (!fine.matches || e.pointerType === "touch") return;
            const rect = button.getBoundingClientRect();
            dx((e.clientX - rect.left - rect.width / 2) * 0.085);
            dy((e.clientY - rect.top - rect.height / 2) * 0.15);
          },
          { signal },
        );
        button.addEventListener(
          "pointerleave",
          () => {
            dx(0);
            dy(0);
          },
          { signal },
        );
      }
    }, root);
    let frame;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      listeners.abort();
      context.revert();
      resets.forEach((fn) => fn());
    };
  }, [paused]);
}
