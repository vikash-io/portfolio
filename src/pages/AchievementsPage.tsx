"use client";

import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/portfolio";

export function AchievementsPage() {
  return (
    <div>
      <section className="bg-[#0c0d10] px-6 pt-16 pb-20 text-[#f4f2ed] sm:px-10 sm:pt-24 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
            Achievements
          </p>
          <h1 className="mt-4 font-architectural text-4xl font-semibold tracking-tight sm:text-6xl">
            Hackathons &{" "}
            <span className="font-editorial italic font-normal text-[#e09f3e]">
              competitive builds
            </span>
            .
          </h1>
        </div>
      </section>

      <section className="bg-[#f5f3ee] px-6 py-20 text-[#111216] sm:px-10 sm:py-28">
        <div className="mx-auto max-w-5xl divide-y divide-[#111216]/12 border-y border-[#111216]/12">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="grid gap-4 py-10 sm:grid-cols-12"
            >
              <div className="font-mono text-xs text-[#52555e] sm:col-span-2">{item.index}</div>
              <div className="sm:col-span-10">
                <h2 className="font-architectural text-2xl font-semibold sm:text-3xl">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[#52555e]">{item.context}</p>
                {item.note && (
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#111216]/80">
                    {item.note}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
