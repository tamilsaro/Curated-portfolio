import { useEffect, useRef, useState } from "react";
import {
  FiArrowRight,
  FiBox,
  FiPenTool,
  FiCloud,
  FiHeart,
} from "react-icons/fi";
import { projects } from "./projects";
import "./Showcase.css";

const icons = { S: FiBox, T: FiPenTool, C: FiCloud, H: FiHeart };
const delay = 4000;
const count = projects.length;

export default function Showcase({ paused }) {
  const tabs = useRef([]);
  const timer = useRef(null);
  const manual = useRef(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // Manual intent wins even if a timer tick is already queued.
  function stop() {
    manual.current = true;
    clearInterval(timer.current);
  }
  useEffect(() => {
    if (paused || manual.current || count < 2) return;
    function schedule() {
      clearInterval(timer.current);
      if (document.hidden || manual.current) return;
      timer.current = setInterval(() => {
        if (!manual.current && !document.hidden)
          setIndex((current) => (current + 1) % count);
      }, delay);
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearInterval(timer.current);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [paused]);

  function select(next, dir = next < index ? -1 : 1) {
    stop();
    if (next === index) return;
    setDirection(dir);
    setIndex(next);
  }
  function navigate(event) {
    const next = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    select(next, ["ArrowLeft", "Home"].includes(event.key) ? -1 : 1);
    tabs.current[next].focus({ preventScroll: true });
  }
  return (
    <div
      className="showcase"
      role="region"
      aria-label="Selected projects"
      aria-roledescription="carousel"
      onPointerDownCapture={stop}
      onFocusCapture={stop}
    >
      <div
        className="projectTabs"
        role="tablist"
        aria-label="Featured projects"
        onKeyDown={navigate}
      >
        {projects.map((p, i) => {
          const Icon = icons[p.mark];
          return (
            <button
              key={p.mark}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={index === i}
              id={"tab-" + p.mark}
              aria-controls={"panel-" + p.mark}
              tabIndex={index === i ? 0 : -1}
              onClick={() => select(i)}
            >
              <Icon aria-hidden="true" className={"mark-" + p.mark} />
              {p.label}
            </button>
          );
        })}
      </div>
      <div className="slideStage" style={{ "--travel": direction * 5 + "%" }}>
        {projects.map((p, i) => (
          <div
            key={p.mark}
            role="tabpanel"
            className="projectPanel"
            inert={index !== i}
            aria-hidden={index !== i}
            id={"panel-" + p.mark}
            aria-labelledby={"tab-" + p.mark}
          >
            <a
              className="showCard"
              href={p.href}
              tabIndex={index === i ? 0 : -1}
              onClick={stop}
            >
              <div className="showInfo">
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <span>
                  View case study <FiArrowRight />
                </span>
              </div>
              <div className="showImage" data-preview="">
                <img src={"/" + p.mark + ".webp"} alt="" decoding="async" />
              </div>
            </a>
          </div>
        ))}
      </div>
      <div
        className="projectPager"
        role="group"
        aria-label="Project pagination"
      >
        {projects.map((p, i) => (
          <button
            key={p.mark}
            type="button"
            aria-label={"Show " + p.name}
            aria-current={index === i ? "true" : undefined}
            onClick={() => select(i)}
          />
        ))}
      </div>
    </div>
  );
}
