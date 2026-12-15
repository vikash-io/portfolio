"use client";

import { lazy, Suspense, useState } from "react";
import { motion } from "framer-motion";
import { SKILL_DISCIPLINES } from "@/data/portfolio";

const StudioSceneCanvas = lazy(() =>
  import("@/components/three/StudioSceneCanvas").then((m) => ({
    default: m.StudioSceneCanvas,
  }))
);

export function SkillsPage() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div>
      {/* Dark 3D Technology Ecosystem Header */}
      <section className="bg-[#0c0d10] px-6 pt-16 pb-20 text-[#f4f2ed] sm:px-10 sm:pt-24 sm:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
              Capabilities · Technical Ecosystem
            </p>
            <h1 className="mt-4 font-architectural text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.06]">
              Tools & disciplines across{" "}
              <span className="font-editorial italic font-normal text-[#e09f3e]">
                intelligence, software, and hardware
              </span>
              .
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Select or hover any discipline below to focus its node in the 3D ecosystem.
            </p>
          </motion.div>

          <div className="lg:col-span-6">
            <Suspense fallback={<div className="h-80 rounded-3xl bg-[#14161b]" />}>
              <StudioSceneCanvas
                kind="skills"
                activeIndex={activeIdx}
                className="h-72 w-full rounded-3xl border border-white/10 bg-[#12141a] sm:h-96"
                interactiveHint="Interactive 3D Technology Ecosystem"
              />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Editorial Disciplines List on Warm Alabaster (No progress bars or percentages) */}
      <section className="bg-[#f5f3ee] px-6 py-20 text-[#111216] sm:px-10 sm:py-28">
        <div className="mx-auto max-w-7xl divide-y divide-[#111216]/12 border-y border-[#111216]/12">
          {SKILL_DISCIPLINES.map((group, idx) => {
            const isSelected = activeIdx === idx;
            return (
              <div
                key={group.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`grid cursor-pointer gap-6 py-9 transition-colors sm:grid-cols-12 sm:px-6 ${
                  isSelected ? "bg-[#eae6dd]" : "hover:bg-[#eae6dd]/50"
                }`}
              >
                <div className="flex items-baseline gap-4 sm:col-span-4">
                  <span className="font-mono text-xs text-[#52555e]">{group.index}</span>
                  <h2 className="font-architectural text-2xl font-semibold sm:text-3xl">
                    {group.title}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#52555e] sm:col-span-4">
                  {group.statement}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-4 sm:justify-end">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#111216]/20 bg-[#f5f3ee] px-3.5 py-1 text-xs font-medium text-[#111216]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
