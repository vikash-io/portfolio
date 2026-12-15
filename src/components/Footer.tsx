import { Mail, Linkedin } from "lucide-react";
import { RouterLink as Link } from "./RouterLink";
import { GitHubIcon } from "./GitHubIcon";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04060b] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="font-mono text-xs font-semibold tracking-widest text-cyan-300">
            VIKASH // {PROFILE.education.shortInstitution}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {PROFILE.tagline} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <Link href="/#projects" className="hover:text-cyan-300">
            Projects
          </Link>
          <Link href="/#skills" className="hover:text-cyan-300">
            Skills
          </Link>
          <Link href="/#experience" className="hover:text-cyan-300">
            Experience
          </Link>
          <Link href="/#contact" className="hover:text-cyan-300">
            Contact
          </Link>
          <a
            href={`mailto:${PROFILE.links.email}`}
            className="inline-flex items-center gap-1.5 rounded border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-slate-200 hover:border-blue-400/40 hover:text-blue-300"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>vikash-io</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
