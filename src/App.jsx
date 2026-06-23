import React, { useEffect, useRef, useState } from "react";
import "./App.css";

// Wraps a section so it fades/slides in the first time it scrolls into view.
function Reveal({ children, className = "", as = "div", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// The hero's signature visual: a coordinate plane that draws its own axes
// and plots two curves on load. Rooted in a math background rather than
// dropped in as decoration — it's the literal "well-defined problem, clear
// solution" line made visible.
function HeroPlot() {
  // Smooth cubic through a handful of points, used for both curves below.
  const curveA =
    "M 20 170 C 60 160, 90 60, 130 50 C 170 40, 190 110, 230 100";
  const curveB = "M 20 130 C 80 170, 140 30, 230 70";

  return (
    <div className="hero-plot" aria-hidden="true">
      <svg viewBox="0 0 250 200" role="presentation">
        {/* faint grid */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`v${i}`}
            className="plot-grid-line"
            x1={20 + i * 42}
            y1="10"
            x2={20 + i * 42}
            y2="180"
          />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={`h${i}`}
            className="plot-grid-line"
            x1="20"
            y1={20 + i * 40}
            x2="230"
            y2={20 + i * 40}
          />
        ))}

        {/* axes */}
        <line className="plot-axis" x1="20" y1="180" x2="230" y2="180" />
        <line className="plot-axis" x1="20" y1="180" x2="20" y2="10" />

        {/* curves */}
        <path className="plot-curve-2" d={curveB} />
        <path className="plot-curve" d={curveA} />

        {/* a couple of plotted points along the primary curve */}
        <circle className="plot-point" cx="130" cy="50" r="4" style={{ animationDelay: "1.4s" }} />
        <circle className="plot-point" cx="230" cy="100" r="4" style={{ animationDelay: "1.7s" }} />

        <text x="234" y="192" className="plot-label">x</text>
        <text x="6" y="14" className="plot-label">y</text>
      </svg>
    </div>
  );
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);

  const facts = [
    { key: "based in", value: "Mumbai, IN" },
    { key: "focus", value: "Frontend / UI systems" },
    { key: "background", value: "Mathematics" },
    { key: "currently", value: "Open to work" }
  ];

  const skillGroups = [
    { coord: "x \u2208 [lang]", title: "Languages", items: ["JavaScript", "TypeScript", "HTML", "CSS"], accent: "var(--accent)" },
    { coord: "x \u2208 [tools]", title: "Frameworks & tools", items: ["React", "Next.js", "Git", "Figma"], accent: "var(--signal)" },
    { coord: "x \u2208 [base]", title: "Foundations", items: ["Linear algebra", "Problem solving", "UI architecture"], accent: "var(--rose)" }
  ];

  const projects = [
    {
      coord: "(01, 03)",
      title: "Product grid component",
      description: "A reusable, responsive product grid built with plain React — no UI library, no bloat.",
      tags: ["React", "CSS Grid"],
      href: "#",
      accent: "var(--signal)",
      glow: "var(--signal-dim)"
    },
    {
      coord: "(02, 03)",
      title: "Portfolio site",
      description: "This site. A single-file build kept deliberately simple and easy to extend.",
      tags: ["React", "Design systems"],
      href: "#",
      accent: "var(--accent)",
      glow: "var(--accent-dim)"
    },
    {
      coord: "(03, 03)",
      title: "Matrix visualizer",
      description: "A small tool for visualizing matrix transformations and eigenvectors on a 2D plane.",
      tags: ["JavaScript", "SVG"],
      href: "#",
      accent: "var(--mint)",
      glow: "var(--mint-dim)"
    }
  ];

  const stats = [
    { value: "3", suffix: "+", label: "Years coding" },
    { value: "12", suffix: "", label: "Projects shipped" },
    { value: "\u221E", suffix: "", label: "Cups of chai" }
  ];

  return (
    <div className="page">
      <div className="glow-field" aria-hidden="true" />
      <div className="grid-field" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />

      {/* Nav */}
      <header className="nav">
        <div className="nav-inner">
          <a href="#top" className="logo">
            Yuvraj<span className="dot">.</span>
          </a>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact" className="nav-resume">Get in touch</a>
          </nav>
          <button
            className="nav-toggle"
            aria-label={navOpen ? "Close menu" : "Open menu"}
            onClick={() => setNavOpen((v) => !v)}
          >
            {navOpen ? "\u2715" : "\u2261"}
          </button>
        </div>
        {navOpen && (
          <nav className="nav-links" style={{ display: "flex", flexDirection: "column", padding: "0 28px 18px", gap: "4px" }}>
            <a href="#about" onClick={() => setNavOpen(false)}>About</a>
            <a href="#skills" onClick={() => setNavOpen(false)}>Skills</a>
            <a href="#projects" onClick={() => setNavOpen(false)}>Projects</a>
            <a href="#contact" onClick={() => setNavOpen(false)}>Get in touch</a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="hero">
        <div className="hero-content">
          <span className="status-pill">
            <span className="status-dot" /> Open to opportunities
          </span>

          <h1 className="hero-name">
            Hi, I'm <span className="hero-highlight">Yuvraj</span>
          </h1>
          <p className="hero-role">Frontend developer</p>
          <p className="hero-tagline">
            I build clean, fast interfaces, and like my problems the way I like
            my proofs: <em>well-defined</em>, with a path to a clear solution.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View my work</a>
            <a href="#contact" className="btn btn-secondary">Let's talk</a>
          </div>

          <div className="hero-stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <p className="stat-value">{s.value}<span>{s.suffix}</span></p>
                <p className="stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <HeroPlot />
      </section>

      {/* About */}
      <Reveal as="section" id="about" className="section">
        <div className="section-inner">
          <div className="section-head">
            <div>
              <p className="coord-label">About</p>
              <h3 className="section-title">A bit about how I work</h3>
            </div>
          </div>

          <div className="about-grid">
            <div>
              <p className="section-text">
                I'm a frontend developer who enjoys turning ambiguous requirements
                into <strong>simple, readable interfaces</strong>. My background in
                mathematics shows up in how I work — I like reducing a screen to its
                smallest reusable parts before writing a single line of CSS, the same
                way you'd reduce a problem before reaching for a proof technique.
              </p>
              <p className="section-text">
                Lately that means thinking carefully about component boundaries,
                state shape, and the kind of CSS architecture that doesn't fight you
                six months later.
              </p>
            </div>

            <div className="fact-ledger">
              {facts.map((f) => (
                <div key={f.key} className="fact-row">
                  <span className="fact-key">{f.key}</span>
                  <span className="fact-value">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Skills */}
      <Reveal as="section" id="skills" className="section">
        <div className="section-inner">
          <div className="section-head">
            <div>
              <p className="coord-label">Skills</p>
              <h3 className="section-title">What I work with</h3>
            </div>
            <span className="section-meta">grouped by domain</span>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="skill-card" style={{ "--card-accent": group.accent }}>
                <p className="skill-card-coord">{group.coord}</p>
                <h4 className="skill-card-title">{group.title}</h4>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span key={item} className="tag">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Projects */}
      <Reveal as="section" id="projects" className="section">
        <div className="section-inner">
          <div className="section-head">
            <div>
              <p className="coord-label">Projects</p>
              <h3 className="section-title">Selected work</h3>
            </div>
            <span className="section-meta">plotted (project, set)</span>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.href}
                className="project-card"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  "--card-accent": project.accent,
                  "--card-glow": project.glow
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
                  e.currentTarget.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
                }}
              >
                <div className="project-top">
                  <span className="project-coord">{project.coord}</span>
                  <span className="project-link" aria-hidden="true">↗</span>
                </div>
                <h4 className="project-title">{project.title}</h4>
                <p className="project-desc">{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag tag-accent">{tag}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Contact */}
      <Reveal as="section" id="contact" className="section contact">
        <div className="section-inner contact-inner">
          <p className="coord-label centered">Contact</p>
          <h3 className="section-title contact-title">Let's build something well-defined.</h3>
          <p className="contact-sub">
            Have a project, a role, or just a tricky UI problem you want a second
            pair of eyes on? My inbox is open.
          </p>
          <a href="mailto:mhatreyuvraj@gmail.com" className="contact-email">
            mhatreyuvraj00@gmail.com
          </a>
          <div className="socials">
            <a href="https://github.com/yuvrajmhatre45/electronic-shop-" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/yourhandle" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://twitter.com/yourhandle" target="_blank" rel="noreferrer">Twitter</a>
          </div>
        </div>
      </Reveal>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Yuvraj. Built with React.</p>
        <a href="#top" className="footer-back">Back to top ↑</a>
      </footer>
    </div>
  );
}
