import { Fragment, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Keep real text and natural wrapping. Word masks avoid measuring line breaks on resize.
export function Title({ children, hero = false }) {
  const Tag = hero ? "h1" : "h2";
  return (
    <Tag aria-label={children.replace("|", " ")}>
      {children.split("|").map((line, i) => (
        <span className="titleLine" key={i}>
          {line.split(" ").map((word, j) => (
            <Fragment key={j}>
              {j > 0 ? " " : ""}
              <span className="mask">
                <span className="revealWord">{word}</span>
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export function useScrollEngine(paused) {
  useLayoutEffect(() => {
    if (paused || !matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    const lenis = new Lenis({
      lerp: 0.115,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
      respectReducedMotion: false,
      prevent: (node) => node.hasAttribute("data-lenis-prevent"),
    });
    const tick = (time) => lenis.raf(time * 1000);
    const update = () => ScrollTrigger.update();
    lenis.on("scroll", update);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [paused]);
}

export function NavRail({ active, children }) {
  const node = useRef(null);
  useLayoutEffect(() => {
    const rail = node.current;
    const nav = rail.parentElement;
    function follow(link) {
      rail.style.opacity = link ? "1" : "0";
      if (!link) return;
      rail.style.width = link.offsetWidth + "px";
      rail.style.transform = "translate3d(" + link.offsetLeft + "px,0,0)";
    }
    const reset = () => follow(nav.querySelector("[aria-current]"));
    const highlight = (e) => {
      const link = e.target.closest("a");
      if (link) follow(link);
    };
    const size = new ResizeObserver(reset);
    size.observe(nav);
    reset();
    nav.addEventListener("pointerover", highlight);
    nav.addEventListener("pointerleave", reset);
    nav.addEventListener("focusin", highlight);
    nav.addEventListener("focusout", reset);
    return () => {
      size.disconnect();
      nav.removeEventListener("pointerover", highlight);
      nav.removeEventListener("pointerleave", reset);
      nav.removeEventListener("focusin", highlight);
      nav.removeEventListener("focusout", reset);
    };
  }, [active]);
  return (
    <>
      <span ref={node} className="rail" aria-hidden="true" />
      {children}
    </>
  );
}

export function Roll({ children }) {
  return (
    <span className="roll">
      <span data-text={children}>{children}</span>
    </span>
  );
}
