"use client";

import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { RouterLink as Link } from "@/components/RouterLink";

const StudioSceneCanvas = lazy(() =>
  import("@/components/three/StudioSceneCanvas").then((m) => ({
    default: m.StudioSceneCanvas,
  }))
);

export function AboutPage() {
  return (
    <div>
      {/* Editorial Intro on Warm Alabaster */}
      <section className="bg-[#f5f3ee] px-6 pt-16 pb-24 text-[#111216] sm:px-10 sm:pt-24 sm:pb-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#52555e]">
              About · {IDENTITY.location}
            </p>
            <h1 className="mt-5 font-architectural text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.05]">
              Designing and engineering{" "}
              <span className="font-editorial italic font-normal text-[#4c6ef5]">
                thoughtful technology
              </span>{" "}
              from scratch.
            </h1>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#52555e] sm:text-lg">
              {IDENTITY.story.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#111216]/12 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#52555e]">
                  Institution
                </p>
                <p className="mt-1 font-architectural text-lg font-semibold">
                  {IDENTITY.shortCollege}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#52555e]">
                  Degree
                </p>
                <p className="mt-1 font-architectural text-lg font-semibold">
                  B.E. CSE ({IDENTITY.graduationYear})
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#52555e]">
                  CGPA
                </p>
                <p className="mt-1 font-architectural text-lg font-semibold">{IDENTITY.cgpa}</p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl bg-[#0c0d10] p-4">
              <Suspense fallback={<div className="h-96 rounded-2xl bg-[#14161b]" />}>
                <StudioSceneCanvas
                  kind="about"
                  className="h-[360px] w-full sm:h-[440px]"
                  interactiveHint="Interactive 3D Strata Sculpture"
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline on Obsidian */}
      <section className="bg-[#0c0d10] px-6 py-24 text-[#f4f2ed] sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
            Trajectory
          </p>
          <h2 className="mt-3 font-architectural text-3xl font-semibold tracking-tight sm:text-4xl">
            How I&apos;ve Been Building
          </h2>

          <div className="mt-14 space-y-10 border-l border-white/15 pl-6 sm:pl-10">
            {IDENTITY.timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="relative"
              >
                <span className="font-mono text-xs text-[#e09f3e]">{item.period}</span>
                <h3 className="mt-1 font-architectural text-2xl font-medium">{item.title}</h3>
                <p className="mt-1 text-sm text-white/60">{item.place}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap gap-4 border-t border-white/10 pt-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#f4f2ed] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0c0d10]"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#f4f2ed] hover:bg-white/10"
            >
              <span>View Experience</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
