import { useEffect, useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Github,
  MapPin,
  Menu,
  X,
  Code2,
  PenTool,
  Layers,
  Plus,
  Mail,
  Check,
  Globe,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { images } from "@/lib/images";
import { getBasename } from "@/utils/Functions";
import previews from "@/assets/project-previews.json";
import { categories, filterProjects, skillGroups, experiences, designCategories, designs, filterDesigns } from "@/lib/portfolio-data";
import { contactSchema } from "@/lib/contact-schema";
import { OrbitArt } from "@/components/portfolio/orbit-art";
import { WebsitePreview } from "@/components/portfolio/website-preview";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { usePageMeta } from "@/hooks/usePageMeta";

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["UI/UX Design", "design"],
  ["Development", "development"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="section-label">
      <span>{number} /</span>
      {children}
    </div>
  );
}

export default function Home() {
  usePageMeta({
    title: "Waqas Alvi — UI/UX Designer & Frontend Developer",
    // title: "Waqas Alvi — Frontend Developer & UI/UX Designer",
    description:
      "Thoughtful design. Exceptional development. Explore the work of Waqas Alvi, a Frontend Developer & UI/UX Designer based in Karachi, Pakistan.",
  });

  const page = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState<(typeof designs)[number] | null>(null);
  const [designCategory, setDesignCategory] = useState<(typeof designCategories)[number]>("All Designs");
  const [formError, setFormError] = useState("");
  const [formSent, setFormSent] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? undefined;
  const activeCategory = categories.includes(category as (typeof categories)[number])
    ? (category ?? "All Projects")
    : "All Projects";

  useEffect(() => {
    setReady(true);
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".hero-reveal", { y: 35, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" });
        gsap.from(".hero-name .letter", {
          yPercent: 105,
          rotate: 5,
          duration: 1.1,
          stagger: 0.045,
          ease: "power4.out",
          delay: 0.25,
        });
        gsap.from(".sculpture-image", { scale: 0.82, opacity: 0, duration: 1.5, ease: "power2.out" });
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) =>
          gsap.from(el, {
            y: 35,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }),
        );
        gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
          const value = Number(el.dataset["counter"]);
          const counter = { value: 0 };
          gsap.to(counter, {
            value,
            duration: 1.2,
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.value)}${value === 6 ? "+" : ""}`;
            },
          });
        });
        gsap.to(".scroll-progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
      }, page);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);

  const previewMap = previews as Record<string, string>;
  const visibleDesigns = filterDesigns(designCategory);

  return (
    <div ref={page} className="portfolio" data-ready={ready}>
      <div className="scroll-progress" />
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="Waqas Alvi home">
          <img src={images.portrait} alt="" />
          <span className="logo-dot">.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([name, id]) => (
            <a key={id} href={`#${id}`} className={id === "home" ? "nav-active" : ""}>
              {name}
            </a>
          ))}
        </nav>
        <a className="nav-talk" href="#contact">
          Let’s talk <ArrowUpRight size={16} />
        </a>
        <button
          className="menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map(([name, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {name}
                <ArrowUpRight size={19} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main>
        <section id="home" className="hero section-shell">
          <div className="hero-topline hero-reveal">
            <span className="eyebrow">INDEPENDENT DESIGNER & DEVELOPER</span>
            <span className="location">
              <MapPin size={13} /> Karachi, Pakistan
            </span>
          </div>
          <div className="hero-main">
            <div className="hero-copy">
              <div className="intro hero-reveal">
                <span className="status-dot" /> HELLO, I’M WAQAS
              </div>
              <h1 className="hero-reveal">
                Designing digital
                <br />
                experiences.
                <br />
                <span className="muted-heading">Building exceptional</span>
                <br />
                <span className="lime-heading">
                  websites<span className="heading-period">.</span>
                </span>
              </h1>
              <p className="hero-description hero-reveal">
                I bridge the gap between thoughtful design and
                <br className="desktop-break" /> powerful development. Turning your ideas into
                <br className="desktop-break" /> digital experiences that feel different.
              </p>
              <div className="hero-actions hero-reveal">
                <a href="#design" className="button-primary magnetic">
                  Explore my work <ArrowUpRight size={19} />
                </a>
                <button className="button-text" onClick={() => setNotice(true)}>
                  Download CV <Download size={16} />
                </button>
              </div>
            </div>
            <div className="hero-art">
              <img
                className="sculpture-image"
                src={images.sculpture}
                alt="An intertwined chrome sculpture with electric lime reflections"
                fetchPriority="high"
              />
              <OrbitArt />
              <div className="art-note">
                <span className="tiny-cross">+</span> AT THE INTERSECTION
                <br />
                <span>OF DESIGN & CODE</span>
              </div>
              <div className="art-coordinate">24.8607° N · 67.0011° E</div>
            </div>
          </div>
          <div className="hero-name" aria-label="Waqas Alvi">
            {"WAQAS ALVI".split("").map((letter, i) => (
              <span className="letter" key={i} aria-hidden="true">
                {letter === " " ? "\u00a0" : letter}
              </span>
            ))}
            <span className="name-asterisk">✳</span>
          </div>
          <div className="hero-footer">
            <span>FRONTEND DEVELOPER & UI/UX DESIGNER</span>
            <a href="#about">
              SCROLL TO EXPLORE <ArrowDown size={15} />
            </a>
          </div>
        </section>
        <div className="expertise-strip">
          <span>THOUGHTFUL DESIGN</span>
          <span className="strip-star">✳</span>
          <span>EXCEPTIONAL DEVELOPMENT</span>
          <span className="strip-star">✳</span>
          <span>MEANINGFUL EXPERIENCES</span>
          <span className="strip-star">✳</span>
          <span>DESIGN THAT WORKS</span>
        </div>
        <section id="about" className="section-shell about-section">
          <SectionLabel number="01">THE PERSON BEHIND THE PIXELS</SectionLabel>
          <div className="about-grid reveal">
            <h2>
              A little about me<span className="lime-heading">.</span>
            </h2>
            <div>
              <p className="large-copy">
                A designer who understands code.
                <br />
                A developer who cares about design.
              </p>
              <p className="body-copy">
                I’m Waqas Alvi, a Frontend Developer and UI/UX Designer with 6+ years of professional experience at
                Salsoft Technologies.
              </p>
              <p className="body-copy">
                I started my journey in frontend development, building responsive and high-performance web applications.
                Over time, I expanded into UI/UX design — creating intuitive interfaces, engaging experiences, and modern
                digital products.
              </p>
              <p className="body-copy">
                I enjoy combining design thinking with technical development to create digital experiences that look
                beautiful and work flawlessly.
              </p>
              <a className="inline-link" href="#experience">
                More about my journey <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div className="stats-row reveal">
            {[
              ["6", "Years of experience", "DESIGN + DEVELOPMENT"],
              ["4", "Years in frontend", "BUILDING WITH PURPOSE"],
              ["2", "Years in UI/UX design", "CRAFTING EXPERIENCES"],
            ].map(([number, label, note]) => (
              <div className="stat" key={label}>
                <div className="stat-value">
                  <span data-counter={number}>
                    {number}
                    {number === "6" && "+"}
                  </span>
                  <ArrowUpRight />
                </div>
                <p>{label}</p>
                <small>{note}</small>
              </div>
            ))}
          </div>
        </section>
        <section id="design" className="section-shell design-section">
          <SectionLabel number="02">SELECTED UI/UX WORK</SectionLabel>
          <div className="section-heading reveal">
            <h2>
              Designing experiences
              <br />
              that <span className="lime-heading">matter.</span>
            </h2>
            <p>
              Exploring ideas, solving problems, and
              <br />
              crafting intuitive digital experiences.
            </p>
          </div>
          <div className="project-filters design-filters" role="group" aria-label="Design categories">
            {designCategories.map((value) => (
              <button
                key={value}
                className={designCategory === value ? "filter-active" : ""}
                aria-pressed={designCategory === value}
                onClick={() => setDesignCategory(value)}
              >
                {value}
                {value === "All Designs" && <span>{designs.length}</span>}
              </button>
            ))}
          </div>
          <div className="design-grid">
            {visibleDesigns.map((item, i) => (
              <article className={`design-card tone-${item.tone} reveal`} key={item.id}>
                <button
                  className="design-visual"
                  onClick={() => setSelectedDesign(item)}
                  aria-label={`Open ${item.name} design`}
                >
                  <WebsitePreview
                    src={`${getBasename()}${item.image}`}
                    name={item.name}
                    hostname={item.name}
                  />
                  <span className="visual-arrow">
                    <ArrowUpRight size={23} />
                  </span>
                </button>
                <div className="design-card-info">
                  <div>
                    <small>{item.category.toUpperCase()} · WEBSITE UI/UX</small>
                    <h3>{item.name}</h3>
                    <p>{item.summary}</p>
                  </div>
                  <span className="project-index">{String(i + 1).padStart(2, "0")}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="design-note">
            <Plus size={14} />
            <p>Hover a screen to scroll the full page. Click any design to open the complete layout.</p>
            <span>FIGMA · ADOBE XD</span>
          </div>
        </section>
        <section id="development" className="section-shell development-section">
          <SectionLabel number="03">FRONTEND DEVELOPMENT</SectionLabel>
          <div className="section-heading reveal">
            <h2>
              Turning designs
              <br />
              into <span className="lime-heading">reality.</span>
            </h2>
            <p>
              Responsive, scalable, and performance-focused.
              <br />
              A selection of websites I’ve brought to life.
            </p>
          </div>
          <div className="project-filters" role="group" aria-label="Project categories">
            {categories.map((value) => (
              <button
                key={value}
                className={activeCategory === value ? "filter-active" : ""}
                aria-pressed={activeCategory === value}
                onClick={() => {
                  if (value === "All Projects") {
                    setSearchParams({}, { replace: true });
                  } else {
                    setSearchParams({ category: value }, { replace: true });
                  }
                }}
              >
                {value}
                {value === "All Projects" && <span>12</span>}
              </button>
            ))}
          </div>
          <div className="development-grid">
            {filterProjects(activeCategory).map((project, i) => (
              <article className="development-card" key={project.id}>
                <a
                  className={`website-preview tone-${project.tone}`}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name}`}
                >
                  {previewMap[project.id] ? (
                    <WebsitePreview
                      src={`${getBasename()}${previewMap[project.id]}`}
                      name={project.name}
                      hostname={new URL(project.url).hostname}
                    />
                  ) : (
                    <div className="unavailable-preview">
                      <Globe size={35} strokeWidth={1} />
                      <strong>{project.name}</strong>
                      <span>LIVE WEBSITE ↗</span>
                      <small>Preview to be added</small>
                    </div>
                  )}
                  <span className="website-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </a>
                <div className="development-info">
                  <small>
                    {project.category.toUpperCase()} <span>0{i + 1}</span>
                  </small>
                  <h3>
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      {project.name}
                      <ArrowUpRight size={18} />
                    </a>
                  </h3>
                  <p>Explore the live website and its digital experience.</p>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="live-link">
                    Live website <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="skills" className="section-shell skills-section">
          <SectionLabel number="04">MY CREATIVE TOOLKIT</SectionLabel>
          <div className="section-heading reveal">
            <h2>
              The right tools.
              <br />
              <span className="muted-heading">The right mindset.</span>
            </h2>
            <p>
              Design thinking meets technical expertise.
              <br />
              Always learning. Always evolving.
            </p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <article className="skill-card reveal" key={group.title}>
                <div className="skill-top">
                  {i === 0 ? <Code2 /> : i === 1 ? <PenTool /> : <Layers />}
                  <span>{group.number}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="experience" className="section-shell experience-section">
          <SectionLabel number="05">THE JOURNEY SO FAR</SectionLabel>
          <div className="experience-grid">
            <div className="reveal">
              <h2>
                Built on
                <br />
                <span className="lime-heading">experience.</span>
              </h2>
              <p className="body-copy">
                Every role, every project, every challenge.
                <br />
                A journey of constant growth.
              </p>
              <div className="experience-stamp">
                6+
                <span>
                  YEARS OF
                  <br />
                  MAKING IT HAPPEN
                </span>
              </div>
            </div>
            <div className="timeline">
              {experiences.map((item, i) => (
                <article className="timeline-item reveal" key={`${item.company}-${i}`}>
                  <div className={`timeline-dot ${item.current ? "current-dot" : ""}`} />
                  <div className="timeline-meta">
                    <span>{item.period}</span>
                    {item.current && <span className="current-tag">CURRENT</span>}
                  </div>
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  {item.details.length > 0 && (
                    <ul>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
          <div className="education reveal">
            <h3>Education & certifications</h3>
            <div>
              <article>
                <small>2020 — 2024</small>
                <h4>Bachelor of Computer Science</h4>
                <p>Virtual University of Pakistan</p>
              </article>
              <article>
                <small>2015 — 2017</small>
                <h4>Diploma of Computer Information Technology</h4>
                <p>Sindh Board of Technical Education</p>
              </article>
              <article>
                <small>2009 — 2011</small>
                <h4>SSC · Computer Science</h4>
                <p>Sindh Board</p>
              </article>
              <article>
                <small>CERTIFICATIONS</small>
                <h4>Multimedia & Web Designing</h4>
                <p>Arena Multimedia Institute · Computer Collegiate Institute</p>
              </article>
            </div>
          </div>
        </section>
        <section id="contact" className="section-shell contact-section">
          <SectionLabel number="06">LET’S MAKE SOMETHING GREAT</SectionLabel>
          <div className="contact-grid">
            <div className="reveal">
              <h2>
                Have a project
                <br />
                in mind?
                <br />
                <span className="lime-heading">Let’s talk.</span>
                <ArrowUpRight className="contact-big-arrow" />
              </h2>
              <p className="body-copy">
                Whether you need a thoughtful designer, a creative developer,
                <br />
                or a little of both — I’d love to hear your idea.
              </p>
              <a className="contact-email" href="mailto:waqasalvi26@gmail.com">
                waqasalvi26@gmail.com <ArrowUpRight size={20} />
              </a>
              <div className="contact-details">
                <a href="tel:+923423391289">+92 342 3391289</a>
                <span>Karachi, Pakistan</span>
              </div>
              <div className="socials">
                <a href="https://github.com/waqasalvi25" target="_blank" rel="noopener noreferrer">
                  <Github size={16} /> GitHub <ArrowUpRight size={13} />
                </a>
                <button onClick={() => setNotice(true)}>
                  LinkedIn <ArrowUpRight size={13} />
                </button>
                <a href="mailto:waqasalvi26@gmail.com">
                  <Mail size={16} /> Email <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
            <form
              className="contact-form reveal"
              onSubmit={(event) => {
                event.preventDefault();
                setFormError("");
                const data = new FormData(event.currentTarget);
                const result = contactSchema.safeParse({
                  name: data.get("name"),
                  email: data.get("email"),
                  message: data.get("message"),
                  trap: data.get("trap"),
                });
                if (!result.success) {
                  setFormError(result.error.issues[0]?.message ?? "Please check your details.");
                  return;
                }
                if (result.data.trap) {
                  setFormSent(true);
                  return;
                }
                const subject = encodeURIComponent(`Portfolio enquiry from ${result.data.name}`);
                const body = encodeURIComponent(
                  `Name: ${result.data.name}\nEmail: ${result.data.email}\n\n${result.data.message}`,
                );
                window.location.href = `mailto:waqasalvi26@gmail.com?subject=${subject}&body=${body}`;
                setFormSent(true);
              }}
            >
              <p className="form-intro">A good conversation is where it all starts.</p>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" placeholder="What should I call you?" required maxLength={100} />
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                maxLength={255}
              />
              <label htmlFor="contact-message">Tell me about your project</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Your idea, your goals, your possibilities…"
                required
                maxLength={5000}
                rows={4}
              />
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="contact-trap">Leave this empty</label>
                <input id="contact-trap" name="trap" tabIndex={-1} autoComplete="off" />
              </div>
              <button className="button-primary" type="submit" disabled={formSent}>
                {formSent ? (
                  <>
                    Message received <Check size={18} />
                  </>
                ) : (
                  <>
                    Send message <ArrowUpRight size={18} />
                  </>
                )}
              </button>
              <div aria-live="polite">
                {formSent && (
                  <p className="form-success">Thanks for reaching out. Your email app should open with the project message.</p>
                )}
                {formError && <p className="form-error">{formError}</p>}
              </div>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <a href="#home" className="footer-wordmark">
          waqas alvi<span>.</span>
        </a>
        <p>Thoughtful design. Exceptional development.</p>
        <div className="footer-bottom">
          <span>© 2026 Waqas Alvi. Crafted with care.</span>
          <span>DESIGNED WITH INTENTION. BUILT WITH PASSION.</span>
          <a href="#home">
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
      <Dialog open={notice} onOpenChange={setNotice}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>A little more to come</DialogTitle>
            <DialogDescription>
              The CV and LinkedIn profile haven’t been added yet. In the meantime, get in touch at waqasalvi26@gmail.com.
            </DialogDescription>
          </DialogHeader>
          <a className="button-primary" href="mailto:waqasalvi26@gmail.com">
            Get in touch <ArrowUpRight size={16} />
          </a>
        </DialogContent>
      </Dialog>
      <Dialog open={selectedDesign !== null} onOpenChange={(open) => { if (!open) setSelectedDesign(null); }}>
        <DialogContent className="design-lightbox">
          <DialogHeader className="design-lightbox-header">
            <DialogTitle>{selectedDesign?.name}</DialogTitle>
            <DialogDescription>
              {selectedDesign ? `${selectedDesign.category} · ${selectedDesign.summary}` : "Website UI/UX design"}
            </DialogDescription>
          </DialogHeader>
          {selectedDesign && (
            <div className="design-lightbox-scroll">
              <img
                src={`${getBasename()}${selectedDesign.image}`}
                alt={`${selectedDesign.name} full website design`}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
