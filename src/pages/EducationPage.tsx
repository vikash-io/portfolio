"use client";

import { motion } from "framer-motion";
import { IDENTITY } from "@/data/portfolio";

export function EducationPage() {
  return (
    <div>
      <section className="bg-[#0c0d10] px-6 pt-16 pb-20 text-[#f4f2ed] sm:px-10 sm:pt-24 sm:pb-24">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
            Education
          </p>
          <h1 className="mt-4 font-architectural text-4xl font-semibold tracking-tight sm:text-6xl">
            Academic foundation in{" "}
            <span className="font-editorial italic font-normal text-[#e09f3e]">
              Computer Science
            </span>
            .
          </h1>
        </div>
      </section>

      <section className="bg-[#f5f3ee] px-6 py-20 text-[#111216] sm:px-10 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-5xl rounded-3xl border border-[#111216]/12 bg-[#eae6dd]/60 p-8 sm:p-12"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-[#4c6ef5]">
            {IDENTITY.shortCollege} · {IDENTITY.location}
          </p>
          <h2 className="mt-3 font-architectural text-3xl font-semibold sm:text-4xl">
            {IDENTITY.college}
          </h2>
          <p className="mt-2 text-lg text-[#52555e]">{IDENTITY.degree}</p>

          <div className="mt-10 grid gap-8 border-t border-[#111216]/12 pt-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#52555e]">
                Current CGPA
              </p>
              <p className="mt-2 font-architectural text-5xl font-semibold text-[#111216]">
                {IDENTITY.cgpa}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#52555e]">
                Expected Graduation
              </p>
              <p className="mt-2 font-architectural text-5xl font-semibold text-[#111216]">
                {IDENTITY.graduationYear}
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
