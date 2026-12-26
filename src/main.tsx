import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Compass,
  Rows3,
  Globe2,
  Download,
  Copy,
  Check,
  X,
  Plus,
  Minus,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Glass } from "./Glass";
import { Study, StudyArt, type ShowStudy } from "./Study";
import {
  email,
  github,
  linkedIn,
  resume,
  jobs,
  projects,
  skills,
  education,
  summary,
} from "./profile";
import "./styles.css";
gsap.registerPlugin(ScrollTrigger);
const sections = [
  "Home",
  "Experience",
  "Projects",
  "Expertise",
  "Education",
  "Contact",
];
const two = (i: number) => String(i).padStart(2, "0");

function Header({
  quick,
  toggle,
  still,
  pause,
}: {
  quick: boolean;
  toggle: (v: boolean) => void;
  still: boolean;
  pause: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const header = document.querySelector("header")!;
    const scroll = () => header.classList.toggle("scrolled", scrollY > 45);
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <>
      <header>
        <a href="#home" aria-label="Home">
          <img
            className="logo"
            src={import.meta.env.BASE_URL + "ks.svg"}
            alt="KS"
          />
        </a>
        <nav className="switch" aria-label="Portfolio mode">
          {["Explore", "Quick View"].map((label, i) => (
            <button
              key={label}
              aria-pressed={quick === !!i}
              onClick={() => toggle(!!i)}
            >
              {quick === !!i && (
                <motion.span
                  layoutId="selector"
                  transition={{ type: "spring", stiffness: 420, damping: 35 }}
                />
              )}
              {i ? <Rows3 /> : <Compass />}
              {label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a className="talk" href="#contact">
            Get in touch <ArrowUpRight />
          </a>
          <button
            className="round hamburger"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => ref.current?.showModal()}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <dialog
        className="menu"
        ref={ref}
        aria-label="Navigation"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="menu-panel">
          <div className="flex justify-between items-center">
            <span className="label">Navigation</span>
            <button
              className="round"
              aria-label="Close menu"
              onClick={() => ref.current?.close()}
            >
              <X />
            </button>
          </div>
          {sections.map((s, i) => (
            <a
              key={s}
              href={"#" + s.toLowerCase()}
              onClick={() => ref.current?.close()}
            >
              <span className="label">{two(i + 1)}</span>
              {s}
              <ArrowUpRight />
            </a>
          ))}
          <button className="motion-btn" aria-pressed={still} onClick={pause}>
            Reduce motion <b>{still ? "On" : "Off"}</b>
          </button>
        </div>
      </dialog>
    </>
  );
}
function DownloadCV() {
  return (
    <a className="pill light" href={resume} download>
      Download CV <Download />
    </a>
  );
}
function Socials() {
  return (
    <div className="socials flex gap-3">
      <a
        className="round"
        href={github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .7a11.5 11.5 0 0 0-3.63 22.4c.58.1.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.32-1.28-1.67-1.28-1.67-1.04-.72.08-.7.08-.7 1.16.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.3-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.94 10.94 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.15c0 .31.2.66.79.55A11.5 11.5 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a
        href={linkedIn}
        className="round"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M4.4 9.4h3.2V20H4.4zM6 4a1.87 1.87 0 1 0 .01 3.74A1.87 1.87 0 0 0 6 4M10 9.4V20h3.2v-5.3c0-3.3 3.9-3.5 3.9 0V20h3.2v-6.1c0-5.6-5.1-5.7-7.1-3.2V9.4z"
          />
        </svg>
      </a>
    </div>
  );
}
function Place() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="place flex items-center">
      <Globe2 />
      Hannover, Germany <span />{" "}
      <time>
        {now.toLocaleTimeString("en-GB", {
          timeZone: "Europe/Berlin",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </time>
    </div>
  );
}
function Hero({ still }: { still: boolean }) {
  function magnet(e: React.PointerEvent<HTMLAnchorElement>) {
    if (still || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.translate =
      (e.clientX - b.left - b.width / 2) * 0.11 +
      "px " +
      (e.clientY - b.top - b.height / 2) * 0.2 +
      "px";
  }
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <div className="role">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <path
                key={i}
                d="M12 0v24"
                transform={"rotate(" + i * 30 + " 12 12)"}
                stroke="currentColor"
                strokeWidth="2.6"
              />
            ))}
          </svg>
          AI Engineer &amp; Data Scientist
        </div>
        <h1>
          Krishna Sai
          <br />
          Sahukara<span>.</span>
        </h1>
        <p>{summary}</p>
        <div className="actions flex gap-3">
          <a
            href="#projects"
            className="pill dark"
            onPointerMove={magnet}
            onPointerLeave={(e) => (e.currentTarget.style.translate = "")}
          >
            View projects <ArrowDown />
          </a>
          <DownloadCV />
        </div>
      </div>
      <Glass still={still} />
      <div className="hero-bottom">
        <Place />
        <a className="scroll-link" href="#experience">
          <span className="mouse" />
          Scroll to explore
        </a>
        <Socials />
      </div>
    </section>
  );
}

function Heading({ index, title }: { index: number; title: string }) {
  return (
    <div className="heading">
      <div className="label">
        <i />
        {two(index)} / {sections[index]}
      </div>
      <h2>
        {title}
        <em>.</em>
      </h2>
    </div>
  );
}
function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="sticky-story">
        <Heading index={1} title="From sensors to agents" />
        <p>
          I started with time series from energy systems. Today I work on a
          different kind of signal — the intent behind a question.
        </p>
      </div>
      <ol className="timeline">
        {jobs.map((j) => (
          <li key={j.company}>
            <div className="label">{j.dates}</div>
            <h3>{j.company}</h3>
            <div className="job-title">
              {j.role}
              {j.location && " · " + j.location}
            </div>
            <p>{j.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
function Projects({ open }: { open: ShowStudy }) {
  const [active, setActive] = useState(0),
    [direction, setDirection] = useState(1);
  const p = projects[active];
  function slide(d: number) {
    setDirection(d);
    setActive((active + d + projects.length) % projects.length);
  }
  return (
    <section
      id="projects"
      className="section showcase"
      aria-label="Project carousel"
    >
      <div className="flex justify-between items-center project-top">
        <div className="label">
          <i />
          02 / Selected projects
        </div>
        <div className="flex items-center gap-3">
          <span className="label mr-2">{two(active + 1)} / 04</span>
          <button
            aria-label="Previous project"
            className="round"
            onClick={() => slide(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Next project"
            className="round"
            onClick={() => slide(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="stage" aria-live="polite">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={active}
            className="project-scene"
            custom={direction}
            variants={{
              in: (d) => ({ x: d * 50, opacity: 0 }),
              out: (d) => ({ x: -d * 50, opacity: 0 }),
            }}
            initial="in"
            animate={{ opacity: 1, x: 0 }}
            exit="out"
            transition={{ duration: 0.23 }}
            onPanEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 65 && Math.abs(info.offset.y) < 60)
                slide(info.offset.x < 0 ? 1 : -1);
            }}
          >
            <div className="project-text">
              <div className="label">
                {p.company} · {p.field}
              </div>
              <h2>{p.title}</h2>
              <p>{p.question}</p>
              <button className="pill light" onClick={() => open(active)}>
                Open case study <ArrowUpRight />
              </button>
            </div>
            <StudyArt index={active} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="project-list">
        {projects.map((item, i) => (
          <button
            aria-pressed={i === active}
            key={item.title}
            onClick={() => slide(i - active)}
          >
            <span>{two(i + 1)}</span>
            {item.title}
          </button>
        ))}
      </div>
    </section>
  );
}
function Expertise({ open }: { open: ShowStudy }) {
  const [active, select] = useState(0);
  const s = skills[active];
  return (
    <section className="section expertise" id="expertise">
      <Heading index={3} title="Inside the stack" />
      <div className="skill-layout">
        <div className="skill-switch">
          {skills.map((item, i) => (
            <button
              key={item.title}
              aria-pressed={i === active}
              onClick={() => select(i)}
            >
              <span className="label">{two(i + 1)}</span>
              {item.title}
              {i === active ? <Minus /> : <Plus />}
            </button>
          ))}
        </div>
        <div className="orbit" aria-live="polite">
          <motion.div
            className="ring"
            animate={{ rotate: active * 72 }}
            transition={{ type: "spring", damping: 24 }}
            aria-hidden="true"
          >
            {skills.map((_, i) => (
              <i
                key={i}
                className={i === active ? "on" : ""}
                style={{ transform: "rotate(" + -i * 72 + "deg)" }}
              />
            ))}
          </motion.div>
          <motion.div
            className="orbit-inner"
            key={active}
            initial={{ y: 12 }}
            animate={{ y: 0 }}
          >
            <h3>{s.tools}</h3>
            <p>{s.use}</p>
            <button className="inline-link" onClick={() => open(s.project)}>
              {projects[s.project].title} <ArrowUpRight />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
function Degrees() {
  return (
    <div className="degrees">
      {education.map(([degree, name, uni, grade, thesis]) => (
        <article key={degree}>
          <div className="label">
            {degree} · Grade {grade}
          </div>
          <h3>{name}</h3>
          <p>{uni}</p>
          {thesis && <p className="thesis">{thesis}</p>}
        </article>
      ))}
    </div>
  );
}
function Email() {
  const [state, set] = useState("");
  const timer = useRef(0);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("Copied");
    } catch {
      set("Select the address to copy");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => set(""), 2500);
  }
  return (
    <div className="email flex items-center gap-3">
      <a href={"mailto:" + email}>{email}</a>
      <button onClick={copy} className="round" aria-label="Copy email">
        {state === "Copied" ? <Check /> : <Copy />}
      </button>
      <span role="status">{state}</span>
    </div>
  );
}
function Closing() {
  return (
    <footer id="contact">
      <div className="closing">
        <div className="label">
          <i />
          05 / Contact
        </div>
        <h2>
          Get in touch<em>.</em>
        </h2>
        <Email />
      </div>
      <div className="flex justify-between items-center">
        <Socials />
        <Place />
        <a href="#home" className="inline-link">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
function Explore({ open, still }: { open: ShowStudy; still: boolean }) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (still) return;
    const ctx = gsap.context(() => {
      gsap.to(".sculpture", {
        rotation: 22,
        xPercent: 8,
        yPercent: 35,
        scale: 0.66,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom 18%",
          scrub: 0.45,
        },
      });
      gsap.to(".hero-text", {
        yPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.fromTo(
        ".timeline",
        { "--progress": "0%" },
        {
          "--progress": "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline",
            start: "top 70%",
            end: "bottom 65%",
            scrub: true,
          },
        },
      );
      gsap.utils
        .toArray<HTMLElement>(".heading,.timeline li,.degrees article,.closing")
        .forEach((el) => {
          gsap.from(el, {
            y: 44,
            ease: "power2.out",
            duration: 0.8,
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
          });
        });
      gsap.fromTo(
        ".showcase",
        { "--turn": "-24deg", "--lift": "52px" },
        {
          "--turn": "24deg",
          "--lift": "-52px",
          ease: "none",
          scrollTrigger: {
            trigger: ".showcase",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
      gsap.fromTo(
        ".experience",
        { "--travel": "0%" },
        {
          "--travel": "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".experience",
            start: "top 80%",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.from(".showcase", {
        borderRadius: 55,
        scale: 0.94,
        ease: "none",
        scrollTrigger: {
          trigger: ".showcase",
          start: "top bottom",
          end: "top 15%",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, [still]);
  return (
    <main ref={root} id="main">
      <Hero still={still} />
      <Experience />
      <Projects open={open} />
      <Expertise open={open} />
      <section id="education" className="section education">
        <Heading index={4} title="Education" />
        <Degrees />
      </section>
      <Closing />
    </main>
  );
}

function Quick({ open }: { open: ShowStudy }) {
  return (
    <main id="main" className="quick">
      <section id="home" className="q-intro">
        <div>
          <h1>
            Krishna Sai Sahukara<em>.</em>
          </h1>
          <h2>AI Engineer &amp; Data Scientist</h2>
          <p>
            Based in Hannover, Germany. {summary} My work spans industrial
            research at Fraunhofer IISB and product engineering at Hase &amp;
            Igel.
          </p>
        </div>
        <div className="q-links">
          <DownloadCV />
          <Email />
          <Socials />
        </div>
      </section>
      <div className="q-layout">
        <div>
          <section id="experience">
            <h2>Experience</h2>
            {jobs.map((j) => (
              <article key={j.company}>
                <div className="label">{j.dates}</div>
                <h3>
                  {j.role} · {j.company}
                </h3>
                <p>{j.detail}</p>
              </article>
            ))}
          </section>
          <section id="projects">
            <h2>Featured projects</h2>
            {projects.map((p, i) => (
              <button key={p.title} onClick={() => open(i)}>
                <strong>
                  {p.title}
                  <ArrowUpRight />
                </strong>
                {p.outcome}
              </button>
            ))}
          </section>
        </div>
        <div>
          <section id="expertise">
            <h2>Technical skills</h2>
            {skills.map((s) => (
              <article key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.tools}</p>
              </article>
            ))}
          </section>
          <section id="education">
            <h2>Education</h2>
            <Degrees />
          </section>
          <section>
            <h2>Languages</h2>
            <p>
              Telugu · Native
              <br />
              English · C1
              <br />
              German · B2
            </p>
          </section>
        </div>
      </div>
      <footer
        id="contact"
        className="flex flex-wrap gap-6 justify-between items-center"
      >
        <Email />
        <Socials />
        <a className="inline-link" href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </main>
  );
}
function App() {
  const [quick, setQuick] = useState(
    new URLSearchParams(location.search).has("quick"),
  );
  const [study, setStudy] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const [pref, setPref] = useState<boolean | null>(null);
  const still = pref ?? !!reduced;
  const positions = useRef([0, 0]);
  function toggle(next: boolean) {
    if (next === quick) return;
    positions.current[+quick] = scrollY;
    history.replaceState(null, "", location.pathname + (next ? "?quick" : ""));
    setQuick(next);
  }
  useLayoutEffect(() => {
    if (!location.hash)
      window.scrollTo({ top: positions.current[+quick], behavior: "instant" });
  }, [quick]);
  return (
    <MotionConfig reducedMotion={still ? "always" : "never"}>
      <div className={still ? "still" : ""}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header
          quick={quick}
          toggle={toggle}
          still={still}
          pause={() => setPref(!still)}
        />
        {quick ? (
          <Quick open={setStudy} />
        ) : (
          <Explore open={setStudy} still={still} />
        )}
        {study !== null && (
          <Study index={study} open={setStudy} close={() => setStudy(null)} />
        )}
      </div>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
