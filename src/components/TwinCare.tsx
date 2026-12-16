import { useRef, useEffect } from "react";
import {
  ArrowUpRight,
  FileImage,
  CloudUpload,
  Server,
  ClipboardCheck,
  HeartPulse,
} from "lucide-react";
import type { ProjectCaseStudy } from "../data/portfolio";

export function TwinPreview() {
  const screen = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = screen.current!;
    const resize = new ResizeObserver(([entry]) => {
      container.style.setProperty(
        "--zoom",
        String(entry.contentRect.width / 1024),
      );
    });
    resize.observe(container);
    return () => resize.disconnect();
  }, []);
  return (
    <div className="tc-preview">
      <div className="tc-window">
        <div>
          <HeartPulse /> TwinCare <small>Medical reports</small>
        </div>
        <div className="screen" ref={screen}>
          <iframe
            tabIndex={-1}
            sandbox=""
            title="Read-only preview of TwinCare’s report upload screen"
            src="/twincare.html"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
const stages = [
  [
    FileImage,
    "React interface",
    "Choose a PDF, PNG, JPEG or text file, or drop one onto the upload area.",
  ],
  [
    CloudUpload,
    "Multipart request",
    "The TypeScript client adds the file to FormData and sends it using POST.",
  ],
  [
    Server,
    "FastAPI endpoint",
    "The server checks the file extension and rejects empty uploads.",
  ],
  [
    ClipboardCheck,
    "Review",
    "The interface shows a duplicate notice or presents the returned measurements for review.",
  ],
] as const;
export function TwinStudy({
  project: p,
  next,
}: {
  project: ProjectCaseStudy;
  next: ProjectCaseStudy;
}) {
  return (
    <div className="tc-study">
      <div className="tc-title">
        <small>
          {p.category} · {p.status}
        </small>
        <h1>
          TwinCare<span>.</span>
        </h1>
        <p>{p.summary}</p>
        <a href={p.githubUrl}>
          View on GitHub <ArrowUpRight />
        </a>
      </div>
      <TwinPreview />
      <div className="tc-caption">
        Report upload screen · Read-only preview{" "}
        <a
          href={
            p.githubUrl +
            "/blob/1cec6ca3148ebdb086ba92a2805398760f961a02/frontend/src/pages/MedicalReportsPage.tsx"
          }
        >
          View component <ArrowUpRight />
        </a>
      </div>
      <section className="block split">
        <div>
          <h2>
            Report uploads<span>.</span>
          </h2>
          <div className="tags">
            {p.techStack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <div>
          <h3>{p.problem}</h3>
          <p>{p.overview}</p>
          <p>{p.approach}</p>
        </div>
      </section>
      <section className="tc-flow block">
        <small>Upload architecture</small>
        <h2>
          From file to review<span>.</span>
        </h2>
        <ol>
          {stages.map(([Icon, title, text]) => (
            <li key={title}>
              <Icon />
              <strong>{title}</strong>
              {text}
            </li>
          ))}
        </ol>
        <code>POST /api/reports/analyze</code>
      </section>
      <a className="pill" href={"/projects/" + next.slug}>
        Next · {next.title}
        <ArrowUpRight />
      </a>
    </div>
  );
}
