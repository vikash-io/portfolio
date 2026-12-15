"use client";

import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { RouterLink as Link } from "@/components/RouterLink";

const StudioSceneCanvas = lazy(() =>
  import("@/components/three/StudioSceneCanvas").then((m) => ({
    default: m.StudioSceneCanvas,
  }))
);

export function ProjectsPage() {
  const major = PROJECTS.filter((p) => p.featured);
  const archive = PROJECTS.filter((p) => !p.featured);

  return (
    <div>
      {/* Editorial Header */}
      <section className="bg-[#0c0d10] px-6 pt-16 pb-20 text-[#f4f2ed] sm:px-10 sm:pt-24 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
            Work Archive · 01 — 07
          </p>
          <h1 className="mt-4 max-w-4xl font-architectural text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.06]">
            Selected systems across{" "}
            <span className="font-editorial italic font-normal text-[#e09f3e]">
              applied AI, full-stack engineering, and hardware
            </span>
            .
          </h1>
        </div>
      </section>

      {/* Three Major Featured Showcases */}
      <section className="bg-[#12141a] px-6 py-16 text-[#f4f2ed] sm:px-10 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20">
          {major.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="grid items-center gap-10 border-b border-white/10 pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12"
            >
              <div className={idx % 2 === 1 ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}>
                <div className="flex items-center gap-3 font-mono text-xs text-white/45">
                  <span>{project.index}</span>
                  <span>/</span>
                  <span>{project.category}</span>
                  <span>·</span>
                  <span className="text-[#e09f3e]">{project.status}</span>
                </div>

                <h2 className="mt-4 font-architectural text-3xl font-semibold tracking-tight sm:text-4xl">
                  {project.title}
                </h2>
                <p className="mt-2 font-editorial text-xl italic text-white/65">
                  {project.subtitle}
                </p>

                <p className="mt-5 text-base leading-relaxed text-white/75">{project.summary}</p>

                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-white/55">
                  {project.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#f4f2ed] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0c0d10] transition-transform hover:-translate-y-0.5"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/65 hover:text-white"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className={idx % 2 === 1 ? "lg:order-1 lg:col-span-7" : "lg:col-span-7"}>
                <Suspense fallback={<div className="h-80 rounded-3xl bg-white/5" />}>
                  <StudioSceneCanvas
                    kind={project.sceneType}
                    className="h-72 w-full rounded-3xl border border-white/10 bg-[#0c0d10] sm:h-96"
                    interactiveHint={
                      project.slug === "itzu"
                        ? "Drag pointer to rotate 3D companion"
                        : "Interactive 3D Visualization"
                    }
                  />
                </Suspense>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Remaining Archive on Warm Alabaster */}
      <section className="bg-[#f5f3ee] px-6 py-20 text-[#111216] sm:px-10 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#52555e]">
            Additional Works & Research
          </p>
          <h2 className="mt-3 font-architectural text-3xl font-semibold tracking-tight sm:text-4xl">
            Explorations & Prototypes
          </h2>

          <div className="mt-12 divide-y divide-[#111216]/12 border-y border-[#111216]/12">
            {archive.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group grid items-center gap-4 py-7 transition-colors hover:bg-[#eae6dd]/60 sm:grid-cols-12 sm:px-4"
              >
                <div className="font-mono text-xs text-[#52555e] sm:col-span-1">
                  {project.index}
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-architectural text-2xl font-semibold group-hover:text-[#4c6ef5]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#52555e]">{project.category}</p>
                </div>
                <p className="text-sm leading-relaxed text-[#52555e] sm:col-span-5">
                  {project.summary}
                </p>
                <div className="flex items-center justify-end gap-2 text-xs font-medium uppercase tracking-wider sm:col-span-2">
                  <span>Case Study</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
