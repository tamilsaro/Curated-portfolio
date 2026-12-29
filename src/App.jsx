const projects = [
  {
    category: "B2B Product Design",
    name: "Stockwise Inventory",
    description: "Inventory management system for B2B teams",
    mark: "S",
    label: "Stockwise",
    href: "https://www.behance.net/gallery/241545161/Stockwise-Inventory-Management-System-B2B",
  },
  {
    category: "Branding Design",
    name: "TIM Studio",
    description: "Brand identity and visual design case study",
    mark: "T",
    label: "TIM Studio",
    href: "https://www.behance.net/gallery/242839773/TIM-Studio-Branding-Case-Study",
  },
  {
    category: "UX/UI Case Study",
    name: "CloudT",
    description: "UX/UI design case study",
    mark: "C",
    label: "CloudT",
    href: "https://www.behance.net/gallery/165295305/CloudT-UX-UI-Case-Study",
  },
  {
    category: "iOS Product Design",
    name: "HealthHub",
    description: "Healthcare app UX/UI case study",
    mark: "H",
    label: "HealthHub",
    href: "https://www.behance.net/gallery/191066689/HealthHub-UI-UX-Case-Study-IOS-",
  },
];

const sideProjects = [
  {
    title: "Harmony Homes",
    detail: "UX case study",
    href: "https://www.behance.net/gallery/239181175/Harmony-Homes-UX-Case-Study",
  },
  {
    title: "ChatGPT",
    detail: "Mobile app UI/UX",
    href: "https://www.behance.net/gallery/169055487/Chat-GPT-Mobile-Application-UIUX",
  },
  {
    title: "Style Studio",
    detail: "Landing page design",
    href: "https://www.behance.net/gallery/180125015/Style-Studio-Landing-Page-UI-UX",
  },
  {
    title: "SCUTS",
    detail: "Social media assets and website revamp (design contribution)",
    href: "https://scuts.in/",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="arrow-icon">
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  );
}

function SocialIcon({ type }) {
  if (type === "behance") {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16">
        <rect x="1.5" y="2.5" width="13" height="11" rx="2" />
        <text x="3.2" y="10.6" fill="currentColor" fontFamily="Arial, sans-serif" fontSize="7.5" fontWeight="700" stroke="none">
          Be
        </text>
      </svg>
    );
  }

  if (type === "email") {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16">
        <rect x="1.5" y="3" width="13" height="10" rx="2" />
        <path d="m2.5 4 5.5 4.5L13.5 4" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16">
        <rect x="1.5" y="2.5" width="13" height="11" rx="2" />
        <text x="3.5" y="10.6" fill="currentColor" fontFamily="Arial, sans-serif" fontSize="7.5" fontWeight="700" stroke="none">
          in
        </text>
      </svg>
    );
  }

  throw new Error(`Unsupported social icon: ${type}`);
}

function ProjectMark({ project }) {
  return (
    <span className="project-mark stockwise-mark" aria-label={project.label}>
      <span>{project.mark}</span>
    </span>
  );
}

function ProjectCard({ project }) {
  return (
    <a className="project-card" href={project.href} target="_blank" rel="noreferrer">
      <ProjectMark project={project} />
      <span className="project-copy">
        <span className="project-category">{project.category}</span>
        <span className="project-name">{project.name}</span>
        <span className="project-description">{project.description}</span>
      </span>
      <ArrowIcon />
    </a>
  );
}

function App() {
  return (
    <>
      <main className="portfolio">
        <header className="topbar">
          <a className="identity" href="#top" aria-label="Tamilmani, home">
            <strong>Tamilmani</strong>
            <span>Product Designer, IN</span>
          </a>
          <nav className="social-links" aria-label="Social links">
            <a href="https://www.linkedin.com/in/tamilmaniuxd/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <SocialIcon type="linkedin" />
            </a>
            <a href="https://www.behance.net/tamilmaniuxd" aria-label="Behance" target="_blank" rel="noreferrer">
              <SocialIcon type="behance" />
            </a>
            <a href="mailto:tamil.saro1@gmail.com" aria-label="Email Tamilmani">
              <SocialIcon type="email" />
            </a>
          </nav>
        </header>

        <section className="intro" id="top">
          <h1>
            Design is how I think.
            <br />
            Execution is how I make it real.
          </h1>
          <p>
            broader product perspective — bridging user experience, product thinking,
            business strategy, and development to create meaningful impact.
          </p>
        </section>

        <section className="projects" aria-label="Selected work">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </section>

        <section className="link-columns" aria-label="More projects">
          <div className="link-column">
            <h2>Side projects</h2>
            <ul>
              {sideProjects.map((item) => (
                <li key={item.title}>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    <span className="link-title">
                      {item.title} <ArrowIcon />
                    </span>
                    <span className="link-detail">{item.detail}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
