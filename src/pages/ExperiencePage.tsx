"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperiencePage() {
  return (
    <div>
      <section className="bg-[#0c0d10] px-6 pt-16 pb-20 text-[#f4f2ed] sm:px-10 sm:pt-24 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
            Experience
          </p>
          <h1 className="mt-4 font-architectural text-4xl font-semibold tracking-tight sm:text-6xl">
            Applied engineering in{" "}
            <span className="font-editorial italic font-normal text-[#e09f3e]">
              AI & enterprise software
            </span>
            .
          </h1>
        </div>
      </section>

      <section className="bg-[#f5f3ee] px-6 py-20 text-[#111216] sm:px-10 sm:py-28">
        <div className="mx-auto max-w-5xl space-y-12">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-3xl border border-[#111216]/12 bg-[#eae6dd]/60 p-8 sm:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#111216]/12 pb-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#4c6ef5]">
                    {item.duration}
                  </span>
                  <h2 className="mt-2 font-architectural text-3xl font-semibold">{item.role}</h2>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-base text-[#52555e]">
                    {item.organizationUrl ? (
                      <a
                        href={item.organizationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#111216] underline-offset-4 hover:underline"
                      >
                        <span>{item.organization}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-medium text-[#111216]">{item.organization}</span>
                    )}
                    {item.department && <span>· {item.department}</span>}
                  </div>
                </div>

                {item.current && (
                  <span className="rounded-full bg-[#111216] px-4 py-1 text-xs font-medium uppercase tracking-wider text-[#f5f3ee]">
                    Current
                  </span>
                )}
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#52555e]">{item.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#111216]/20 bg-[#f5f3ee] px-3.5 py-1 text-xs font-medium text-[#111216]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
