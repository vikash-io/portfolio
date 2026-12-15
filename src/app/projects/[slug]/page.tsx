import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertCircle, CheckCircle2 } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { PROJECTS } from "@/data/portfolio";
import { HudNavbar } from "@/components/HudNavbar";
import { Footer } from "@/components/Footer";
import { ProjectDiagram } from "@/components/ProjectDiagram";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found — Vikash" };
  }
  return {
    title: `${project.title} — Vikash Portfolio`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="hud-grid-bg flex min-h-screen flex-col">
      <HudNavbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to All Projects</span>
        </Link>

        <article className="hud-panel hud-corner mt-8 rounded-2xl p-6 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                {project.index} // {project.category}
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                {project.title}
              </h1>
              {project.subtitle && (
                <p className="mt-1.5 text-base text-slate-300">{project.subtitle}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-200">
                {project.status}
              </span>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 font-mono text-xs text-slate-100 hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          </div>

          {/* Architecture Visualization */}
          <div className="my-8 rounded-xl border border-slate-800 bg-[#05070d]/90 p-4 sm:p-6">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-slate-400">
              SYSTEM_ARCHITECTURE // SCHEMATIC
            </div>
            <div className="h-36 sm:h-44">
              <ProjectDiagram type={project.diagramType} title={project.title} />
            </div>
          </div>

          {project.importantNote && (
            <div className="mb-8 flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-400/10 p-4 text-sm text-amber-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{project.importantNote}</span>
            </div>
          )}

          <div className="space-y-8">
            <section>
              <h2 className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {project.description}
              </p>
            </section>

            <div className="grid gap-8 sm:grid-cols-2">
              <section className="rounded-xl border border-slate-800/80 bg-[#05070d]/60 p-5">
                <h2 className="font-mono text-xs uppercase tracking-widest text-blue-300">
                  Technical Areas
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {project.technicalAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-slate-800/80 bg-[#05070d]/60 p-5">
                <h2 className="font-mono text-xs uppercase tracking-widest text-violet-300">
                  Architecture Notes
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {project.architectureNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section>
              <h2 className="font-mono text-xs uppercase tracking-widest text-slate-400">
                Technologies Used
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
