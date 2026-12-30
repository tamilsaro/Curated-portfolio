import { useLayoutEffect, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiArrowDown,
  FiMail,
  FiMapPin,
  FiLayers,
  FiGrid,
  FiMonitor,
  FiBookOpen,
  FiPenTool,
  FiCode,
} from "react-icons/fi";
import { FaBehance, FaLinkedinIn, FaInvision } from "react-icons/fa";
import { SiFramer, SiSketch } from "react-icons/si";
import { Title, Roll } from "./Studio";

const positions = [
  {
    id: "duruper",
    company: "Duruper",
    title: "UX Designer",
    dates: "Feb 2026 – Present",
    icon: FiLayers,
    intro:
      "I design the Duruper web app and company website. I work with users, developers and stakeholders to decide what a feature should do and how it should feel.",
    points: [
      [
        "Research",
        "I study how people use the product and test alternative designs through usability sessions and A/B tests.",
      ],
      [
        "Product design",
        "I map workflows, prototype interactions and design accessible layouts for different screen sizes.",
      ],
      [
        "Delivery",
        "I work with developers through handoff and review the implementation against the design.",
      ],
    ],
  },
  {
    id: "ioready",
    company: "Ioready Private Limited",
    title: "Junior UI/UX Designer",
    dates: "Sep 2024 – Oct 2025",
    icon: FiGrid,
    intro:
      "I worked on more than ten projects across hospitality, finance, rental management and enterprise software. Each product had to work for people with different roles and priorities.",
    points: [
      [
        "OTELSOFT",
        "I designed reservation flows for a hotel management system and an online booking engine, with reusable components for the staff interface.",
      ],
      [
        "Restaurant POS",
        "I mapped how orders move between cashiers, tables and the kitchen. I designed touch interfaces for dine-in, takeaway, room service and billing.",
      ],
      [
        "Revgro7",
        "I organized collaboration tools in Briefcase and designed financial dashboards for Backpack.",
      ],
      [
        "TenantPro",
        "I researched rental workflows and designed separate portals for landlords and tenants.",
      ],
    ],
  },
  {
    id: "goitdev",
    company: "Goitdev Technologies",
    title: "UI/UX Designer",
    dates: "Oct 2023 – Dec 2023",
    icon: FiMonitor,
    intro:
      "I worked with a cross-functional team on responsive web applications. I translated business requirements and user insights into flows, wireframes and interactive prototypes.",
    points: [],
  },
];
const studies = [
  [
    FiBookOpen,
    "Master of Computer Applications",
    "Institute of Distance Education",
    "2023 – 2025",
  ],
  [FiPenTool, "Advanced UI/UX Design", "Aspira Design School", "2022 – 2023"],
  [
    FiCode,
    "Bachelor of Computer Applications",
    "Agurchand Manmull Jain College",
    "2019 – 2022",
  ],
];
const sections = [
  ["experience", "Experience"],
  ["education", "Education"],
  ["tools", "Tools"],
  ["practice", "Design practice"],
];
const practice = [
  [
    "Research",
    "User interviews and usability tests help me find the point where a task becomes difficult. I compare alternatives with heuristic reviews and A/B tests.",
  ],
  [
    "Interaction",
    "I map the steps in a task before I draw screens. In a restaurant, for example, that means following an order from the table to the kitchen and back to the cashier.",
  ],
  [
    "Design systems",
    "I document components, visual styles and interaction states so a pattern works across dashboards, mobile screens and touch terminals.",
  ],
];

function useAboutScroll(ref, paused) {
  const [active, setActive] = useState("experience");
  useLayoutEffect(() => {
    const root = ref.current;
    const line = root.querySelector(".jobLine");
    const nodes = [...root.querySelectorAll(".jobNode")];
    const chapters = sections.map(([id]) => document.getElementById(id));
    let frame = 0;
    function measure() {
      frame = 0;
      const height = window.innerHeight;
      const chapter = chapters
        .filter(
          (el) =>
            el.getBoundingClientRect().top <= Math.max(185, height * 0.35),
        )
        .at(-1);
      setActive(chapter?.id || "experience");
      const positions = nodes.map((n) => {
        const rect = n.getBoundingClientRect();
        return rect.top + rect.height / 2;
      });
      const length = positions.at(-1) - positions[0];
      const position = Math.min(
        length,
        Math.max(0, height * 0.5 - positions[0]),
      );
      line.style.setProperty("--path", length + "px");
      line.style.setProperty(
        "--progress",
        paused ? 1 : position / Math.max(1, length),
      );
      nodes.forEach((node, i) =>
        node.classList.toggle("reached", positions[i] <= height * 0.5 + 1),
      );
      const max = document.documentElement.scrollHeight - height;
      const bar = document.querySelector("header .reading");
      if (bar)
        bar.style.transform =
          "scaleX(" +
          (paused ? 0 : Math.min(1, window.scrollY / Math.max(1, max))) +
          ")";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const size = new ResizeObserver(schedule);
    size.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const target = document.getElementById(window.location.hash.slice(1));
    if (target)
      target.scrollIntoView?.({ behavior: "instant", block: "start" });
    measure();
    const items = [...root.querySelectorAll("[data-enter]")];
    let observer;
    if (!paused && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          let i = 0;
          for (const { target, isIntersecting } of entries) {
            if (!isIntersecting) continue;
            target.style.setProperty("--delay", Math.min(i++, 5) * 85 + "ms");
            target.classList.add("arrive");
            observer.unobserve(target);
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      items.forEach((item) => observer.observe(item));
    }
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      size.disconnect();
      observer?.disconnect();
      items.forEach((el) => el.classList.remove("arrive"));
    };
  }, [paused, ref]);
  return active;
}

function Job({ job }) {
  const Icon = job.icon;
  return (
    <li id={job.id}>
      <a
        className="jobNode"
        href={"#" + job.id}
        aria-label={"Link to " + job.company}
      >
        <Icon />
      </a>
      <article data-enter="">
        <div className="jobHeading">
          <h3>{job.company}</h3>
          <span>{job.dates}</span>
        </div>
        <div className="jobTitle">{job.title}</div>
        <p>{job.intro}</p>
        {job.points.length > 0 && (
          <ul>
            {job.points.map(([title, copy]) => (
              <li key={title}>
                <strong>{title}.</strong> {copy}
              </li>
            ))}
          </ul>
        )}
      </article>
    </li>
  );
}

export default function AboutPage({ paused, tools, linkedin, behance, email }) {
  const ref = useRef(null);
  const active = useAboutScroll(ref, paused);
  const toolkit = [
    ...tools.map(([img, name, role]) => [img, name, role]),
    [SiFramer, "Framer", "Interactive sites"],
    [SiSketch, "Sketch", "Interface layouts"],
    [FaInvision, "InVision", "Prototype reviews"],
  ];
  return (
    <div className="bioPage wrap" ref={ref}>
      <section className="bioIntro" aria-labelledby="bio-name">
        <div>
          <small data-enter="">About me · Chennai, India</small>
          <h1 id="bio-name" data-enter="">
            Hi, I’m <span>Tamilmani.</span>
          </h1>
          <p data-enter="">
            I’m a product designer at <a href="#duruper">Duruper</a>. I design
            software for the people who use it everyday.
          </p>
          <p data-enter="">
            I’ve designed tools for hotel staff managing reservations, cashiers
            taking orders and tenants managing their rentals. I like learning
            how people work, then finding the steps they could do without.
          </p>
          <div className="bioLinks" data-enter="">
            <a href="#experience" className="btn orange">
              <Roll>My experience</Roll>
              <FiArrowDown />
            </a>
            {[
              [linkedin, "LinkedIn", FaLinkedinIn],
              [behance, "Behance", FaBehance],
              ["mailto:" + email, "Email Tamilmani", FiMail],
            ].map(([href, label, Icon]) => (
              <a
                href={href}
                key={label}
                className="icon"
                title={label}
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <div className="photoFrame" data-enter="">
          <div className="bioPhoto">
            <img src="/portrait.webp" alt="Tamilmani" fetchPriority="high" />
          </div>
          <div className="photoCaption">
            <strong>Tamilmani</strong>
            <span>
              <FiMapPin /> Chennai
            </span>
          </div>
        </div>
      </section>
      <div className="bioLayout">
        <div
          role="navigation"
          aria-label="About page sections"
          className="bioIndex"
        >
          <small>On this page</small>
          {sections.map(([id, label]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="bioContent">
          <section id="experience">
            <div data-enter="">
              <small>01 / Experience</small>
              <Title>Where I’ve worked.</Title>
            </div>
            <ol className="jobLine">
              {positions.map((job) => (
                <Job key={job.id} job={job} />
              ))}
            </ol>
          </section>
          <section id="education">
            <div data-enter="">
              <small>02 / Education</small>
              <Title>Where I studied.</Title>
            </div>
            <div className="studyRows">
              {studies.map(([Icon, degree, school, dates]) => (
                <div className="study" key={degree} data-enter="">
                  <Icon />
                  <div>
                    <h3>{degree}</h3>
                    <p>{school}</p>
                  </div>
                  <span>{dates}</span>
                </div>
              ))}
            </div>
          </section>
          <section id="tools">
            <div data-enter="">
              <small>03 / Toolkit</small>
              <Title>Tools I use.</Title>
            </div>
            <ul className="bioTools">
              {toolkit.map(([Icon, name, role]) => (
                <li key={name} data-enter="">
                  {typeof Icon === "string" ? (
                    <img src={Icon} alt="" />
                  ) : (
                    <Icon />
                  )}
                  <div>
                    <strong>{name}</strong>
                    <p>{role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section id="practice">
            <div data-enter="">
              <small>04 / Design practice</small>
              <Title>How I work.</Title>
            </div>
            {practice.map(([title, copy]) => (
              <div className="practiceRow" data-enter="" key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
            <div className="bioActions" data-enter="">
              <a href="/#work" className="btn orange">
                <Roll>Selected work</Roll>
                <FiArrowRight />
              </a>
              <a href={linkedin} className="text">
                <Roll>LinkedIn</Roll>
                <FiArrowUpRight />
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
