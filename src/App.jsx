import { lazy, Suspense } from "react";
import "./AboutPage.css";
import Showcase from "./Showcase";
import { Title, Roll, NavRail, useScrollEngine } from "./Studio";
import { Ribbon, Orbit, Quote } from "./Kinetic";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  FiArrowRight,
  FiArrowDown,
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiMenu,
  FiSun,
  FiMoon,
  FiActivity,
  FiX,
  FiPlus,
  FiChevronRight,
} from "react-icons/fi";
import { HeroMotion, useMotion, Wave } from "./Experience";
import { sideProjects } from "./projects";
import Process from "./Process";
import figma from "devicon/icons/figma/figma-original.svg";
import xd from "devicon/icons/xd/xd-original.svg";
import photoshop from "devicon/icons/photoshop/photoshop-original.svg";
import illustrator from "devicon/icons/illustrator/illustrator-original.svg";
import webflow from "devicon/icons/webflow/webflow-original.svg";
import html5 from "devicon/icons/html5/html5-original.svg";

const tools = [
  [
    figma,
    "Figma",
    "Interface design",
    "I build reusable components, map states and prototype complete user flows.",
  ],
  [
    xd,
    "Adobe XD",
    "Prototyping",
    "I link screens to test navigation and timing before development.",
  ],
  [
    photoshop,
    "Photoshop",
    "Image editing",
    "I retouch photography and prepare assets for different screen sizes.",
  ],
  [
    illustrator,
    "Illustrator",
    "Visual identity",
    "I draw brand marks and icons that work across digital and print formats.",
  ],
  [
    webflow,
    "Webflow",
    "Site development",
    "I build responsive layouts and test interactions on working pages.",
  ],
  [
    html5,
    "HTML/CSS",
    "Front-end design",
    "I use semantic markup and CSS to refine responsive layouts, focus states and motion.",
  ],
];
const email = "tamil.saro1@gmail.com";
const linkedin = "https://www.linkedin.com/in/tamilmaniuxd/";
const behance = "https://www.behance.net/tamilmaniuxd";
const AboutPage = lazy(() => import("./AboutPage"));
const isAbout = /^\/about(?:\/index\.html|\/)?$/.test(window.location.pathname);
const nav = ["Work", "Process", "Tools", "About", "FAQ"];
const faq = [
  [
    "What projects do you work on?",
    "My work spans B2B tools, mobile apps, landing pages and brand identities. Stockwise and HealthHub show two different sides of my product design work.",
  ],
  [
    "Where are you based?",
    "I’m based in Chennai, India, in the IST time zone (UTC+5:30).",
  ],
  [
    "Where can I see the full case studies?",
    <>
      Select any project in <a href="#work">Selected work</a> or browse my{" "}
      <a href={behance}>Behance portfolio</a>.
    </>,
  ],
  [
    "How can we work together?",
    <>
      Email <a href={"mailto:" + email}>{email}</a> with a short description of
      your project, timeline and the help you need.
    </>,
  ],
];
function Logo() {
  return (
    <a
      className="logo"
      href={isAbout ? "/" : "#home"}
      aria-label="Tamilmani, home"
    >
      tamilmani <span>&gt;_</span>
    </a>
  );
}
function Header({ dark, toggleTheme, paused, toggleMotion }) {
  const [open, toggle] = useState(false);
  const [active, setActive] = useState("");
  const menu = useRef(null);
  const root = useRef(null);
  useEffect(() => {
    const sections = [...nav, "Contact"].map((n) =>
      document.getElementById(n.toLowerCase()),
    );
    const update = () => {
      root.current?.classList.toggle("compact", window.scrollY > 24);
      if (isAbout) {
        setActive("about");
        return;
      }
      const current = sections
        .filter((el) => el.getBoundingClientRect().top < innerHeight * 0.4)
        .at(-1);
      setActive(current?.id || "");
    };
    const outside = (e) => {
      if (!root.current.contains(e.target)) toggle(false);
    };
    const resize = () => {
      toggle(false);
      update();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  return (
    <header
      ref={root}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          toggle(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          toggle(false);
          menu.current.focus();
        }
      }}
      onClick={(e) => {
        if (e.target.closest("a")) toggle(false);
      }}
    >
      <div className="wrap bar">
        <Logo />
        <button
          className="icon menu"
          ref={menu}
          aria-controls="navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav
          data-lenis-prevent=""
          id="navigation"
          aria-label="Main"
          className={open ? "open" : ""}
        >
          <NavRail active={active}>
            {nav.map((n) => (
              <a
                key={n}
                href={
                  n === "About"
                    ? "/about/"
                    : (isAbout ? "/#" : "#") + n.toLowerCase()
                }
                aria-current={
                  active === n.toLowerCase()
                    ? isAbout
                      ? "page"
                      : "location"
                    : undefined
                }
              >
                <Roll>{n}</Roll>
              </a>
            ))}
          </NavRail>
        </nav>
        <div className="actions">
          <button type="button" className="motionChoice"
            onClick={toggleMotion}
            title={paused ? "Enable motion" : "Reduce motion"}
            aria-label={paused ? "Enable motion" : "Reduce motion"}>
            <FiActivity aria-hidden="true" />
            {paused && <span>Enable motion</span>}
          </button>
          <button
            type="button"
            className="icon themeToggle"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}
          >
            <FiSun aria-hidden="true" className="sun" />
            <FiMoon aria-hidden="true" className="moon" />
          </button>
          <a className="btn orange" aria-label="Get in touch" href="#contact">
            <Roll>Get in touch</Roll> <FiArrowUpRight />
          </a>
        </div>
        <div className="reading" aria-hidden="true" />
      </div>
    </header>
  );
}

function Work({ paused }) {
  useLayoutEffect(() => {
    if (window.location.hash)
      document
        .getElementById(window.location.hash.slice(1))
        ?.scrollIntoView?.({ behavior: "instant", block: "start" });
  }, []);
  return (
    <section id="work" className="wrap section isShowcase">
      <div className="sectionHead">
        <div>
          <small>01 / Portfolio</small>
          <Title>Selected work.</Title>
        </div>
      </div>
      <Showcase paused={paused} />
      <Archive />
    </section>
  );
}

const covers = [
  "/harmony-homes.webp",
  "/chat-gpt.webp",
  "/style-studio.webp",
  "/scuts.webp",
];
function Archive() {
  const [selected, select] = useState(0);
  return (
    <div className="archive split">
      <div>
        <small>Also on my desk</small>
        <h3>Side projects</h3>
        <div className="proof" aria-hidden="true">
          {covers.map((src, i) => (
            <img
              key={src}
              src={src}
              loading="lazy"
              alt=""
              className={i === selected ? "current" : ""}
            />
          ))}
        </div>
      </div>
      <div>
        {sideProjects.map((p, i) => (
          <a
            className="archiveRow"
            data-active={i === selected}
            href={p.href}
            key={p.title}
            onPointerEnter={() => select(i)}
            onFocus={() => select(i)}
          >
            <span>0{i + 1}</span>
            <img className="thumb" alt="" src={covers[i]} loading="lazy" />
            <div>
              <strong>{p.title}</strong>
              <p>{p.detail}</p>
            </div>
            <FiArrowUpRight />
          </a>
        ))}
      </div>
    </div>
  );
}
function Tools() {
  const [selected, set] = useState(3);
  const [src, title, role, description] = tools[selected];
  return (
    <section id="tools" className="wrap section split">
      <div>
        <small>03 / Toolkit</small>
        <Title>Tools of the trade.</Title>
        <div className="toolbox" role="group" aria-label="Explore my tools">
          {tools.map(([img, name], i) => (
            <button
              aria-pressed={i === selected}
              key={name}
              onClick={() => set(i)}
            >
              <img src={img} alt="" />
              {name}
              <FiChevronRight />
            </button>
          ))}
        </div>
      </div>
      <div className="toolstage" aria-live="polite">
        <div key={title} className="swap">
          <div className="dial">
            <Orbit tools={tools} selected={selected} />
            <img alt="" src={src} />
          </div>
          <small>{title}</small>
          <h3>{role}</h3>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="wrap section">
      <div className="split about">
        <div className="portrait">
          <img
            src="/portrait.webp"
            alt="Tamilmani"
            onLoad={(e) => e.currentTarget.classList.add("loaded")}
            decoding="async"
            loading="lazy"
          />
        </div>
        <div>
          <small>04 / About me</small>
          <Title>Hi, I’m Tamilmani.</Title>
          <p>
            I’m a UX designer at Duruper in Chennai. I design web applications
            and test them with the people who use them.
          </p>
          <p>
            Before Duruper, I worked on tools for hotel reservations, restaurant
            billing and rental management.
          </p>
          <a className="text" href="/about/">
            <Roll>More about me</Roll> <FiArrowRight />
          </a>
        </div>
      </div>
      <div className="numbers">
        {[
          ["1.5", "+ yrs", "Design experience"],
          ["4", "+", "Case studies"],
          ["9", "", "Design tools"],
          ["4", "", "Side projects"],
        ].map(([n, u, label]) => (
          <div key={label}>
            <b className="count">{n}</b>
            <span>{u}</span>
            <p>{label}</p>
          </div>
        ))}
      </div>
      <figure>
        <Quote>
          “Tamilmani’s design thinking is exceptional. He brings clarity,
          creativity, and a user-first mindset to every project.”
        </Quote>
        <figcaption>Product Manager · Dunu</figcaption>
      </figure>
    </section>
  );
}

function Questions() {
  const [active, set] = useState(null);
  return (
    <section className="wrap section split" id="faq">
      <div>
        <small>05 / FAQ</small>
        <Title>Common questions.</Title>
      </div>
      <div>
        {faq.map(([q, a], i) => (
          <div className="question" key={q}>
            <h3>
              <button
                aria-controls={"answer" + i}
                aria-expanded={active === i}
                onClick={() => set(active === i ? null : i)}
              >
                {q}
                <FiPlus />
              </button>
            </h3>
            <div
              id={"answer" + i}
              className="answer"
              inert={active !== i}
              aria-hidden={active !== i}
            >
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact({ paused, dark }) {
  const [status, set] = useState("");
  const address = useRef(null);
  useEffect(() => {
    if (status) {
      const t = setTimeout(() => set(""), 3500);
      return () => clearTimeout(t);
    }
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Email copied");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      set("Email selected. Use Copy to save it.");
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <small>{isAbout ? "05" : "06"} / Contact</small>
        <Title>Let’s build something together.</Title>
        <div className="contactRow">
          <a ref={address} href={"mailto:" + email}>
            {email}
          </a>
          <button
            className="icon"
            aria-label="Copy email address"
            onClick={copy}
          >
            {status === "Email copied" ? <FiCheck /> : <FiCopy />}
          </button>
        </div>
        <div className="notice" role="status">
          {status}
        </div>
        <Wave paused={paused} dark={dark} />
        <div className="foot">
          <Logo />
          <div>
            <a href={linkedin}>
              LinkedIn <FiArrowUpRight />
            </a>
            <a href={behance}>
              Behance <FiArrowUpRight />
            </a>
          </div>
          <a href="#home">
            <Roll>Back to top</Roll> <FiArrowUp />
          </a>
        </div>
        <div className="legal">
          © {new Date().getFullYear()} Tamilmani · Chennai, India
        </div>
      </div>
    </footer>
  );
}

const motionQuery = "(prefers-reduced-motion: reduce)";
function reduceMotion() {
  try {
    const choice = localStorage.getItem("portfolio-motion");
    if (choice === "full" || choice === "reduce") return choice === "reduce";
  } catch {}
  return window.matchMedia(motionQuery).matches;
}
function useTheme() {
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === "dark",
  );
  const manual = useRef(false);
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      if (manual.current) return;
      let saved;
      try {
        saved = window.localStorage.getItem("portfolio-theme");
      } catch {}
      setDark(saved === "dark" || (saved !== "light" && system.matches));
    }
    sync();
    system.addEventListener("change", sync);
    return () => system.removeEventListener("change", sync);
  }, []);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = dark
      ? "#141312"
      : "#fffdfa";
  }, [dark]);
  function toggleTheme() {
    manual.current = true;
    try {
      window.localStorage.setItem("portfolio-theme", dark ? "light" : "dark");
    } catch {}
    setDark(!dark);
  }
  return [dark, toggleTheme];
}
export default function App() {
  const [dark, toggleTheme] = useTheme();
  const [paused, setPaused] = useState(reduceMotion);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(reduceMotion());
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  function toggleMotion() {
    try {
      localStorage.setItem("portfolio-motion", paused ? "full" : "reduce");
    } catch {}
    setPaused(!paused);
  }
  useScrollEngine(paused);
  useMotion(paused || isAbout);

  return (
    <div id="home" className={paused ? "still" : "moving"}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header dark={dark} toggleTheme={toggleTheme} paused={paused} toggleMotion={toggleMotion} />
      <main id="main">
        {isAbout ? (
          <Suspense
            fallback={<div style={{ minHeight: "90vh" }} aria-busy="true" />}
          >
            <AboutPage
              paused={paused}
              tools={tools}
              linkedin={linkedin}
              behance={behance}
              email={email}
            />
          </Suspense>
        ) : (
          <>
            <section className="hero wrap">
              <div>
                <small>Product designer · Chennai, India</small>
                <Title hero>
                  Design is how I think.|Execution is how I make it real.
                </Title>
                <p>
                  I’m Tamilmani. I turn complex workflows into clear, usable web
                  and mobile experiences.
                </p>
                <div className="actions">
                  <a className="btn orange" href="#work">
                    <Roll>Explore work</Roll> <FiArrowDown />
                  </a>
                  <a className="btn" href="#process">
                    <Roll>My process</Roll> <FiArrowRight />
                  </a>
                </div>
              </div>
              <HeroMotion paused={paused} dark={dark} />
            </section>
            <Ribbon />
            <Work paused={paused} />
            <Process />
            <Tools />
            <About />
            <Questions />
          </>
        )}
      </main>
      <Contact paused={paused} dark={dark} />
      <div className="pointer" aria-hidden="true">
        View <FiArrowUpRight />
      </div>
    </div>
  );
}
