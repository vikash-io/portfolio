import { useEffect, useRef, useState } from "react";
import { ArrowRight, MapPin, Moon, Sun } from "lucide-react";
import { IDENTITY } from "../data/portfolio";

const roles = [
  "AI Developer",
  "Full-Stack Developer",
  "Software Engineer",
  "Computer Science Engineer",
];
const indiaTime = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

export function LocalTime() {
  const [now, set] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => set(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="eyebrow">
      <MapPin />
      {IDENTITY.location}{" "}
      <time dateTime={now.toISOString()}>{indiaTime.format(now)}</time>
    </div>
  );
}

export function Notebook() {
  const [index, set] = useState(0);
  const [manual, stop] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (manual || media.matches) return;
    const timer = setInterval(() => {
      if (
        !media.matches &&
        !document.hidden &&
        !document.querySelector(
          ".notebook:is(:hover,:focus), .light-grid[open]",
        ) &&
        scrollY < innerHeight * 0.65
      )
        set((i) => (i + 1) % roles.length);
    }, 4400);
    return () => clearInterval(timer);
  }, [manual]);
  return (
    <>
      <h1>
        Hi, I’m Vikash<span>.</span>
        <br />
        <em>I am {index === 0 ? "an" : "a"}</em>
      </h1>
      <button
        className="notebook"
        onClick={() => {
          stop(true);
          set((index + 1) % roles.length);
        }}
        aria-label={roles[index] + ". Flip to the next role"}
        title="Flip to the next role"
      >
        <span className="binding" aria-hidden>
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <span className="sheet" key={index}>
          <strong data-size={index}>{roles[index]}</strong>
          <ArrowRight />
        </span>
      </button>
    </>
  );
}

export function ThemeSwitch({ home }: { home: boolean }) {
  const [dark, set] = useState(
    () => document.documentElement.dataset.theme === "dark",
  );
  const start = useRef<number | null>(null);
  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    set(!dark);
    try {
      localStorage.setItem("vikash-theme", next);
    } catch {
      /* Session only. */
    }
  }
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button
      className={home ? "cord" : "theme-switch"}
      aria-label={label}
      title={label}
      onPointerDown={(e) => {
        if (!home) return;
        start.current = e.clientY;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (start.current !== null)
          e.currentTarget.style.setProperty(
            "--pull",
            Math.min(55, Math.max(0, e.clientY - start.current)) + "px",
          );
      }}
      onLostPointerCapture={(e) => {
        start.current = null;
        e.currentTarget.style.removeProperty("--pull");
      }}
      onClick={toggle}
    >
      <span>{dark ? <Sun /> : <Moon />}</span>
    </button>
  );
}
