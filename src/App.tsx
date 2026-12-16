import { LightGrid } from "./components/LightGrid";
import { LocalTime, Notebook, ThemeSwitch } from "./components/Notebook";
import { Portrait } from "./components/Portrait";
import { useEffect, useState, lazy, Suspense } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowLeft,
  ArrowUp,
  Menu,
  X,
  Copy,
  Check,
  Scale,
  Cpu,
  Footprints,
  MapPin,
} from "lucide-react";
import {
  IDENTITY as me,
  PROJECTS,
  SKILL_DISCIPLINES,
  ACHIEVEMENTS,
  type ProjectCaseStudy,
} from "./data/portfolio";
import { TwinPreview, TwinStudy } from "./components/TwinCare";
import { GitHubIcon } from "./components/GitHubIcon";
const Experience = lazy(() => import("./components/Experience"));
const path = location.pathname
  .replace(/\/+$/, "")
  .replace(/^\/projects\/aura$/, "/projects/moment")
  .replace(/^\/projects\/goofy$/, "/projects/itzu");
const project = PROJECTS.find((p) => path === "/projects/" + p.slug);
const archive = path === "/projects";
const home = path === "";
const resumeUrl = "/Vikash-Resume.pdf";
const links = ["Home", "Projects", "About", "Experience"];
const extra = ["Skills", "Education", "Achievements", "Contact"];
const page = [...links, ...extra].find((s) => "/" + s.toLowerCase() === path);
function Header() {
  const [open, toggle] = useState(false);
  const active = home ? "Home" : project ? "Projects" : page;
  return (
    <header>
      <div className="wrap bar">
        <a href="/" className="brand">
          <i />
          Vikash
        </a>
        <nav className={open ? "open" : ""}>
          {links.map((s) => (
            <a
              key={s}
              className={active === s ? "active" : ""}
              onClick={() => toggle(false)}
              href={s === "Home" ? "/" : "/" + s.toLowerCase()}
              aria-current={s === active ? "page" : undefined}
            >
              {s}
            </a>
          ))}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => toggle(false)}
          >
            Résumé <ArrowUpRight size={15} />
          </a>
        </nav>
        <div className="top-actions">
          {!home && <ThemeSwitch home={false} />}
          <a
            className="pill talk"
            onClick={() => toggle(false)}
            href="/contact"
          >
            Let’s talk <ArrowUpRight />
          </a>
        </div>
        <button
          className="toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Social() {
  return (
    <>
      <a className="circle" aria-label="GitHub" href={me.github}>
        <GitHubIcon />
      </a>
      <a className="circle" aria-label="LinkedIn" href={me.linkedin}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M4 3h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1M6 10v8h2.6v-8zm1.3-4.1a1.5 1.5 0 100 3 1.5 1.5 0 000-3M10.5 10v8H13v-4c0-2.5 3-2.7 3-.1V18h2.5v-4.8c0-4-4-4.1-5.5-2.1V10z"
            fillRule="evenodd"
          />
        </svg>
      </a>
    </>
  );
}
function Hero() {
  return (
    <section className="hero">
      <ThemeSwitch home />
      <div className="intro">
        <LocalTime />
        <Notebook />
        <p>Building Intelligent Systems. Engineering Ideas Into Reality.</p>
        <div className="actions">
          <a href="/projects" className="pill">
            Explore My Projects <ArrowDownRight />
          </a>
          <a className="pill outline" href="/contact">
            Contact Me
          </a>
          <Social />
        </div>
      </div>
      <div className="visual">
        <Portrait />
      </div>
    </section>
  );
}
function Cover({ p }: { p: ProjectCaseStudy }) {
  return (
    <div aria-hidden className={"cover c" + p.index}>
      {p.gallery ? (
        <img loading="lazy" src={"/images/" + p.gallery[0][0]} alt="" />
      ) : p.index === "02" ? (
        <div className="paper">
          <Scale /> DataDrifters
          <hr />
          <small>CIVIL LAW &nbsp; / &nbsp; CASE ANALYSIS</small>
          <div />
          <div />
          <div />
        </div>
      ) : p.slug === "twincare" ? (
        <TwinPreview />
      ) : p.index === "04" ? (
        <div className="chip">
          <Cpu />
          Sovereign AI
        </div>
      ) : p.index === "06" ? (
        <div className="phone">
          <i />
          {p.title}
          <div />
        </div>
      ) : (
        <div className="pitch">
          <div />
          <Footprints />
        </div>
      )}
    </div>
  );
}
function Work() {
  const [filter, select] = useState("All");
  return (
    <section id="projects" className="block">
      <div className="heading">
        <h2>
          {archive ? "All projects" : "Selected work"}
          <span>.</span>
        </h2>
        {!archive && (
          <a href="/projects">
            All projects <ArrowUpRight />
          </a>
        )}
      </div>
      {archive && (
        <div className="filters">
          {["All", "AI", "Software", "Hardware"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => select(f)}
            >
              {f}
            </button>
          ))}
        </div>
      )}
      <div className={archive ? "cards" : "cards selected"}>
        {PROJECTS.filter((p) =>
          archive ? filter === "All" || p.group === filter : p.showOnHome,
        ).map((p) => (
          <a key={p.slug} href={"/projects/" + p.slug}>
            <Cover p={p} />
            <h3>
              {p.title}
              <ArrowUpRight />
            </h3>
            <p>{p.subtitle}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
function Profile() {
  return (
    <section className="block split" id="about">
      <div>
        <h2>
          About me<span>.</span>
        </h2>
        <p className="location">
          <MapPin />
          {me.location}
        </p>
      </div>
      <div>
        <h3>I study Computer Science and Engineering at {me.shortCollege}.</h3>
        <p>
          I am a Computer Science and Engineering student passionate about
          artificial intelligence, software development and building meaningful
          technology products.
        </p>

        <p>
          I build software and experiment with hardware. One project started
          with a question about how to check citations in legal documents.
          Another started with a tiny display and an ESP32.
        </p>
        <p>
          My interests include machine learning, large language models,
          retrieval-augmented generation and full-stack development. I like
          taking an idea from a sketch to a working system and understanding how
          the parts fit together.
        </p>
        <a className="row" href={resumeUrl} download>
          Download résumé (PDF) <ArrowDownRight />
        </a>
        {extra.slice(0, 3).map((item) => (
          <a key={item} className="row" href={"/" + item.toLowerCase()}>
            {item}
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}
function Details() {
  return (
    <section className="block split details">
      <h2>
        {page}
        <span>.</span>
      </h2>
      <div>
        {page === "Skills" &&
          SKILL_DISCIPLINES.map((s) => (
            <details key={s.id} open={s.id === "ai"}>
              <summary>{s.title}</summary>
              <p>{s.items.join(" · ")}</p>
            </details>
          ))}
        {page === "Education" && (
          <>
            <small>Expected graduation · {me.graduationYear}</small>
            <h3>{me.degree}</h3>
            <p>
              {me.college} ({me.shortCollege})
            </p>
            <strong className="grade">
              {me.cgpa} <small>CGPA</small>
            </strong>
          </>
        )}
        {page === "Achievements" &&
          ACHIEVEMENTS.map((a) => (
            <article key={a.id}>
              <small>/{a.index}</small>
              <h3>{a.title}</h3>
            </article>
          ))}
      </div>
    </section>
  );
}
function Gallery({
  images,
}: {
  images: NonNullable<ProjectCaseStudy["gallery"]>;
}) {
  const [index, set] = useState(0);
  return (
    <figure className="gallery">
      <img src={"/images/" + images[index][0]} alt={images[index][1]} />
      <figcaption aria-live="polite">{images[index][1]}</figcaption>
      <div>
        {images.map(([url, label], i) => (
          <button
            key={url}
            aria-label={label}
            aria-pressed={i === index}
            onClick={() => set(i)}
          >
            <img alt="" src={"/images/" + url} />
          </button>
        ))}
      </div>
    </figure>
  );
}
function Study({ p }: { p: ProjectCaseStudy }) {
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  return (
    <section className="study">
      <a href="/projects">
        <ArrowLeft /> All projects
      </a>
      {p.slug === "twincare" ? (
        <TwinStudy project={p} next={next} />
      ) : (
        <>
          <div className="split">
            <div>
              <small>{p.category}</small>
              <h2>
                {p.title}
                <span>.</span>
              </h2>
              <p>{p.summary}</p>
              {p.links?.map(([label, url]) => (
                <a
                  key={url}
                  className={p.slug === "itzu" ? "pill project-live" : "resource"}
                  href={url}
                >
                  {label}
                  <ArrowUpRight />
                </a>
              ))}
              {p.githubUrl && (
                <a className="pill" href={p.githubUrl}>
                  View on GitHub <ArrowUpRight />
                </a>
              )}
            </div>
            {p.gallery ? <Gallery images={p.gallery} /> : <Cover p={p} />}
          </div>
          {p.flow && (
            <ol className="flow">
              {p.flow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}
          <div className="block split">
            <div>
              <h3>{p.status}</h3>
              <div className="tags">
                {p.techStack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div>
              {p.overview && (
                <>
                  <h3>Overview</h3>
                  <p>{p.overview}</p>
                </>
              )}
              {p.problem && (
                <>
                  <h3>Problem</h3>
                  <p>{p.problem}</p>
                </>
              )}
              {p.approach && (
                <>
                  <h3>Approach</h3>
                  <p>{p.approach}</p>
                </>
              )}
              {p.architecture.length > 0 && (
                <>
                  <h3>
                    {p.slug === "itzu" ? "Hardware versions" : "Architecture"}
                  </h3>
                  <ul>
                    {p.architecture.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </>
              )}
              {p.implementedFeatures.length > 0 && (
                <>
                  <h3>
                    {p.slug === "itzu" ? "Firmware examples" : "Features"}
                  </h3>
                  <ul>
                    {p.implementedFeatures.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </>
              )}
              {p.importantNote && <p>{p.importantNote}</p>}
              <a className="pill" href={"/projects/" + next.slug}>
                Next · {next.title} <ArrowUpRight />
              </a>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
function Contact() {
  const [status, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(me.email);
      set("Copied");
    } catch {
      set("Select the address to copy it manually");
    }
    setTimeout(() => set(""), 3000);
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <div className="actions">
          <a href={"mailto:" + me.email}>
            {me.email}
            <ArrowUpRight />
          </a>
          <button className="circle" onClick={copy} aria-label="Copy email">
            {status === "Copied" ? <Check /> : <Copy />}
          </button>
        </div>
        <div role="status">{status}</div>
        <div className="footlinks">
          {extra.map((item) => (
            <a key={item} href={"/" + item.toLowerCase()}>
              {item}
            </a>
          ))}
        </div>
        <div className="end">
          <Social />
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
function Compose() {
  return (
    <section className="block split">
      <div>
        <h2>
          Contact<span>.</span>
        </h2>
        <p>{me.location}</p>
        <a href={"mailto:" + me.email}>
          {me.email} <ArrowUpRight />
        </a>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const body =
            String(form.get("message")) +
            "\n\n" +
            form.get("name") +
            "\n" +
            form.get("email");
          location.href =
            "mailto:" +
            me.email +
            "?subject=" +
            encodeURIComponent("Portfolio inquiry from " + form.get("name")) +
            "&body=" +
            encodeURIComponent(body);
        }}
      >
        <label>
          Name
          <input required name="name" autoComplete="name" maxLength={90} />
        </label>
        <label>
          Email
          <input required type="email" name="email" autoComplete="email" />
        </label>
        <label>
          Message
          <textarea required rows={5} name="message" maxLength={1200} />
        </label>
        <button className="pill">
          Open email draft <ArrowUpRight />
        </button>
        <p>Review and send the draft in your email app.</p>
      </form>
    </section>
  );
}
function Content() {
  if (home)
    return (
      <>
        <Hero />
        <LightGrid />
        <Work />
        <Profile />
      </>
    );
  if (project) return <Study p={project} />;
  if (archive) return <Work />;
  if (page === "About") return <Profile />;
  if (page === "Experience")
    return (
      <Suspense fallback={<h2>Experience</h2>}>
        <Experience />
      </Suspense>
    );
  if (page === "Contact") return <Compose />;
  if (page && extra.includes(page)) return <Details />;
  return (
    <section className="block">
      <h2>Page not found</h2>
      <a href="/">Return home</a>
    </section>
  );
}
export default function App() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const scope = document.querySelector("main")!;
    let dispose = () => {};
    let mounted = true;
    if (!media.matches)
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
        .then(([{ gsap }, { ScrollTrigger }]) => {
          if (!mounted || media.matches) return;
          gsap.registerPlugin(ScrollTrigger);
          const ctx = gsap.context(() => {
            for (const el of scope.querySelectorAll(
              ".block:not(:first-child), .flow, .details article, .tc-preview, .study li:not(.flow li)",
            )) {
              gsap.from(el, {
                scrollTrigger: { trigger: el, start: "top 97%", once: true },
                y: 22,
                opacity: 0,
                duration: 0.55,
                clearProps: "transform,opacity",
              });
            }
          }, scope);
          dispose = () => ctx.revert();
        })
        .catch(() => {});
    document.title =
      (project?.title ||
        page ||
        (home ? "AI Developer & Software Engineer" : "Page not found")) +
      " — Vikash";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        project?.summary ||
          (page
            ? me.name + " · " + page + " · " + me.location
            : me.name +
              " builds AI tools, full-stack applications and connected devices in Coimbatore, India."),
      );
    return () => {
      mounted = false;
      dispose();
    };
  }, []);
  return (
    <div id="home">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main className="wrap" id="content">
        <Content />
      </main>
      <Contact />
    </div>
  );
}
