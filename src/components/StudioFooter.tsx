import { ArrowUpRight } from "lucide-react";
import { IDENTITY } from "@/data/portfolio";
import { RouterLink as Link } from "./RouterLink";

export function StudioFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0c0d10] px-6 py-16 text-[#f4f2ed] sm:px-10 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
              {IDENTITY.creativeConcept}
            </p>
            <h2 className="mt-4 font-architectural text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s build something{" "}
              <span className="font-editorial italic font-normal text-[#e09f3e]">
                meaningful
              </span>
              .
            </h2>
            <a
              href={`mailto:${IDENTITY.email}`}
              className="mt-6 inline-block border-b border-white/30 pb-1 text-base text-white/85 transition-colors hover:border-white hover:text-white"
            >
              {IDENTITY.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-white">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/skills" className="hover:text-white">
                    Skills
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                Background
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <Link href="/experience" className="hover:text-white">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link href="/achievements" className="hover:text-white">
                    Achievements
                  </Link>
                </li>
                <li>
                  <Link href="/education" className="hover:text-white">
                    Education
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                Channels
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a
                    href={IDENTITY.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={IDENTITY.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={IDENTITY.reflexLabs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    <span>Reflex Labs</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45">
          <span>
            © {new Date().getFullYear()} {IDENTITY.name} · {IDENTITY.location}
          </span>
          <span>
            {IDENTITY.shortCollege} · {IDENTITY.degree} ({IDENTITY.graduationYear})
          </span>
        </div>
      </div>
    </footer>
  );
}
