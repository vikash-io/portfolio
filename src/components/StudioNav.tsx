"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { RouterLink as Link } from "./RouterLink";

const PRIMARY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

const OVERLAY_LINKS = [
  { index: "01", label: "Home", href: "/", note: "The Future Is Built" },
  { index: "02", label: "About", href: "/about", note: "Story & Philosophy" },
  { index: "03", label: "Projects", href: "/projects", note: "Selected Works & Case Studies" },
  { index: "04", label: "Skills", href: "/skills", note: "Technical Ecosystem" },
  { index: "05", label: "Experience", href: "/experience", note: "Reflex Labs & Roots" },
  { index: "06", label: "Achievements", href: "/achievements", note: "Hackathons & Milestones" },
  { index: "07", label: "Education", href: "/education", note: "KPRIET · 2029" },
  { index: "08", label: "Contact", href: "/contact", note: "Start a Conversation" },
];

export function StudioNav({
  currentPath,
  tone = "dark",
}: {
  currentPath: string;
  tone?: "dark" | "light";
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isLight = tone === "light";

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 backdrop-blur-md ${
          isLight
            ? "border-b border-[#111216]/10 bg-[#f5f3ee]/85 text-[#111216]"
            : "border-b border-white/10 bg-[#0c0d10]/80 text-[#f4f2ed]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
          <Link
            href="/"
            className="font-architectural text-sm font-semibold tracking-[0.22em] uppercase transition-opacity hover:opacity-75"
          >
            {IDENTITY.monogram}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {PRIMARY_LINKS.map((item) => {
              const active =
                currentPath === item.href ||
                (item.href !== "/" && currentPath.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[13px] tracking-wide transition-opacity ${
                    active ? "opacity-100 font-medium" : "opacity-65 hover:opacity-100"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute -bottom-1 left-0 right-0 h-px ${
                        isLight ? "bg-[#111216]" : "bg-[#f4f2ed]"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open full navigation menu"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors ${
              isLight
                ? "border-[#111216]/20 hover:bg-[#111216] hover:text-[#f5f3ee]"
                : "border-white/20 hover:bg-[#f4f2ed] hover:text-[#0c0d10]"
            }`}
          >
            <span>Index</span>
          </button>
        </div>
      </header>

      {/* Full-Screen Editorial Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-label="Site navigation directory"
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0c0d10] px-6 py-6 text-[#f4f2ed] sm:px-12 sm:py-10"
          >
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-b border-white/10 pb-5">
              <span className="font-architectural text-sm font-semibold tracking-[0.22em] uppercase">
                {IDENTITY.monogram} — DIRECTORY
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs uppercase tracking-wider hover:bg-white hover:text-[#0c0d10]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <nav aria-label="Full directory" className="mx-auto my-8 w-full max-w-7xl">
              <ul className="grid gap-3 md:grid-cols-2 md:gap-x-16 md:gap-y-4">
                {OVERLAY_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.03 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline justify-between border-b border-white/10 py-3 transition-colors hover:border-white/40"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-white/40">{item.index}</span>
                        <span className="font-architectural text-2xl font-medium tracking-tight transition-transform duration-200 group-hover:translate-x-2 sm:text-3xl">
                          {item.label}
                        </span>
                      </div>
                      <span className="hidden text-xs text-white/45 group-hover:text-white/80 sm:inline">
                        {item.note}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55">
              <span>{IDENTITY.location}</span>
              <div className="flex items-center gap-6">
                <a
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={IDENTITY.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a href={`mailto:${IDENTITY.email}`} className="hover:text-white">
                  {IDENTITY.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
