"use client";

import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import { RouterLink as Link } from "@/components/RouterLink";

const StudioSceneCanvas = lazy(() =>
  import("@/components/three/StudioSceneCanvas").then((m) => ({
    default: m.StudioSceneCanvas,
  }))
);

export function ProjectCaseStudyPage({ project }: { project: ProjectCaseStudy }) {
  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div>
      {/* Dark Studio Case Study Header */}
      <section className="bg-[#0c0d10] px-6 pt-12 pb-20 text-[#f4f2ed] sm:px-10 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-white/50">
                <span>{project.index}</span>
                <span>·</span>
                <span>{project.category}</span>
                <span>·</span>
                <span className="text-[#e09f3e]">{project.status}</span>
              </div>

              <h1 className="mt-4 font-architectural text-4xl font-semibold tracking-tight sm:text-6xl">
                {project.title}
              </h1>
              <p className="mt-3 font-editorial text-2xl italic text-white/75">
                {project.subtitle}
              </p>

              <p className="mt-6 text-base leading-relaxed text-white/75 sm:text-lg">
                {project.overview}
              </p>

              {project.importantNote && (
                <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{project.importantNote}</span>
                </div>
              )}

              {project.githubUrl && (
                <div className="mt-8">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#f4f2ed] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0c0d10]"
                  >
                    <span>View Repository on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.div>

            <div className="lg:col-span-6">
              <Suspense fallback={<div className="h-80 rounded-3xl bg-[#14161b]" />}>
                <StudioSceneCanvas
                  kind={project.sceneType}
                  className="h-72 w-full rounded-3xl border border-white/10 bg-[#12141a] sm:h-[420px]"
                  interactiveHint={
                    project.slug === "itzu"
                      ? "Move pointer to inspect 3D hardware"
                      : "Interactive 3D System Model"
                  }
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Breakdown on Warm Alabaster */}
      <section className="bg-[#f5f3ee] px-6 py-20 text-[#111216] sm:px-10 sm:py-28">
        <div className="mx-auto max-w-5xl space-y-16">
          <div className="grid gap-10 border-b border-[#111216]/12 pb-14 md:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#52555e]">
                01 · Problem
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#111216]/85">
                {project.problem}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#52555e]">
                02 · Approach
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#111216]/85">
                {project.approach}
              </p>
            </div>
          </div>

          <div className="grid gap-10 border-b border-[#111216]/12 pb-14 md:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#52555e]">
                03 · Architecture
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#111216]/85">
                {project.architecture.map((line, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#4c6ef5]">0{i + 1}</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#52555e]">
                04 · Implemented Features
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#111216]/85">
                {project.implementedFeatures.map((feat) => (
                  <li key={feat} className="border-b border-[#111216]/10 pb-2">
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#52555e]">
              05 · Technologies
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#111216]/20 px-4 py-1.5 text-xs font-medium text-[#111216]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next Case Study Bar */}
      <section className="bg-[#12141a] px-6 py-16 text-[#f4f2ed] sm:px-10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
              Next Case Study
            </p>
            <h2 className="mt-2 font-architectural text-3xl font-semibold">
              {nextProject.title}
            </h2>
          </div>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-medium uppercase tracking-wider hover:bg-[#f4f2ed] hover:text-[#0c0d10]"
          >
            <span>Open {nextProject.title}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
