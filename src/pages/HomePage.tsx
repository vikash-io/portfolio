"use client";

import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { IDENTITY, PROJECTS } from "@/data/portfolio";
import { RouterLink as Link } from "@/components/RouterLink";

const StudioSceneCanvas = lazy(() =>
  import("@/components/three/StudioSceneCanvas").then((m) => ({
    default: m.StudioSceneCanvas,
  }))
);

export function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div>
      {/* 1. IMMERSIVE FULL-SCREEN HERO (Obsidian) */}
      <section className="relative overflow-hidden bg-[#0c0d10] px-6 pt-14 pb-24 text-[#f4f2ed] sm:px-10 sm:pt-20 sm:pb-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/50">
              {IDENTITY.monogram} · {IDENTITY.location}
            </p>

            <h1 className="mt-6 font-architectural text-4xl font-semibold tracking-tight text-[#f4f2ed] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {IDENTITY.heroHeadline}
            </h1>

            <p className="mt-6 font-editorial text-2xl italic text-[#e09f3e] sm:text-3xl">
              {IDENTITY.heroRole}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              {IDENTITY.heroIntro}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#f4f2ed] px-7 py-3.5 text-sm font-semibold text-[#0c0d10] transition-transform hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-[#f4f2ed] transition-colors hover:bg-white/10"
              >
                <span>Get In Touch</span>
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-7 border-t border-white/10 pt-6 text-xs tracking-wider uppercase text-white/55">
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <Suspense
              fallback={
                <div className="h-[420px] w-full rounded-3xl bg-[#14161b]/60 sm:h-[520px]" />
              }
            >
              <StudioSceneCanvas
                kind="home"
                className="h-[400px] w-full sm:h-[520px]"
                interactiveHint="Move pointer to inspect 3D sculpture"
              />
            </Suspense>
          </motion.div>
        </div>
      </section>

      {/* 2. EDITORIAL STATEMENT (Warm Alabaster Light Contrast) */}
      <section className="bg-[#f5f3ee] px-6 py-24 text-[#111216] sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#52555e]">
              Philosophy · {IDENTITY.shortCollege}
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-architectural text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.12]">
              {IDENTITY.creativeConcept}{" "}
              <span className="font-editorial italic font-normal text-[#4c6ef5]">
                From first principles to working systems.
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52555e] sm:text-lg">
              {IDENTITY.story[1]}
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 border-b border-[#111216] pb-1 text-sm font-medium transition-opacity hover:opacity-70"
            >
              <span>Read my story</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. SELECTED WORKS PREVIEW (Deep Charcoal) */}
      <section className="bg-[#12141a] px-6 py-24 text-[#f4f2ed] sm:px-10 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
                Selected Works
              </p>
              <h2 className="mt-3 font-architectural text-3xl font-semibold tracking-tight sm:text-5xl">
                Featured Case Studies
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors hover:bg-[#f4f2ed] hover:text-[#0c0d10]"
            >
              <span>All 7 Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 space-y-12">
            {featuredProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="grid items-center gap-8 rounded-3xl border border-white/10 bg-[#0c0d10]/70 p-6 sm:p-10 lg:grid-cols-12"
              >
                <div className={idx % 2 === 1 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
                  <div className="flex items-center gap-3 font-mono text-xs text-white/45">
                    <span>{project.index}</span>
                    <span>·</span>
                    <span>{project.category}</span>
                  </div>
                  <h3 className="mt-3 font-architectural text-3xl font-semibold tracking-tight sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-white/70">
                    {project.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/55">
                    {project.techStack.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f4f2ed] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0c0d10] transition-transform hover:-translate-y-0.5"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className={idx % 2 === 1 ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}>
                  <Suspense fallback={<div className="h-64 rounded-2xl bg-white/5" />}>
                    <StudioSceneCanvas
                      kind={project.sceneType}
                      className="h-64 w-full rounded-2xl bg-[#141720]/70 sm:h-80"
                    />
                  </Suspense>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CHAPTER DIRECTORY (Warm Alabaster) */}
      <section className="bg-[#f5f3ee] px-6 py-20 text-[#111216] sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Skills", sub: "Technical Ecosystem", href: "/skills" },
            { label: "Experience", sub: "Reflex Labs & Roots", href: "/experience" },
            { label: "Achievements", sub: "Hackathons & Events", href: "/achievements" },
            { label: "Education", sub: "KPRIET · B.E. CSE 2029", href: "/education" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#111216]/12 bg-[#eae6dd]/60 p-6 transition-colors hover:bg-[#111216] hover:text-[#f5f3ee]"
            >
              <span className="font-mono text-[11px] uppercase tracking-widest opacity-55">
                {item.sub}
              </span>
              <div className="mt-8 flex items-center justify-between">
                <span className="font-architectural text-2xl font-semibold">{item.label}</span>
                <ArrowUpRight
                  className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
