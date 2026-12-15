"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "@/data/portfolio";
import { MotionProvider } from "@/components/MotionProvider";
import { StudioNav } from "@/components/StudioNav";
import { StudioFooter } from "@/components/StudioFooter";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { ProjectCaseStudyPage } from "@/pages/ProjectCaseStudyPage";
import { SkillsPage } from "@/pages/SkillsPage";
import { ExperiencePage } from "@/pages/ExperiencePage";
import { AchievementsPage } from "@/pages/AchievementsPage";
import { EducationPage } from "@/pages/EducationPage";
import { ContactPage } from "@/pages/ContactPage";

function normalizePath(p: string): string {
  if (!p || p === "/") return "/";
  return p.replace(/\/+$/, "");
}

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== "undefined" ? normalizePath(window.location.pathname) : "/"
  );

  useEffect(() => {
    const onPopState = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const projectMatch = pathname.match(/^\/projects\/([^/]+)$/);
  const matchedProject = projectMatch
    ? PROJECTS.find((p) => p.slug === projectMatch[1])
    : undefined;

  const navTone: "dark" | "light" = pathname === "/about" ? "light" : "dark";

  const renderPage = () => {
    if (matchedProject) return <ProjectCaseStudyPage project={matchedProject} />;
    switch (pathname) {
      case "/about":
        return <AboutPage />;
      case "/projects":
        return <ProjectsPage />;
      case "/skills":
        return <SkillsPage />;
      case "/experience":
        return <ExperiencePage />;
      case "/achievements":
        return <AchievementsPage />;
      case "/education":
        return <EducationPage />;
      case "/contact":
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-[#0c0d10]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#f4f2ed] focus:px-5 py-2 text-xs font-semibold text-[#0c0d10]"
        >
          Skip to content
        </a>

        <StudioNav currentPath={pathname} tone={navTone} />

        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            id="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="flex-1"
          >
            {renderPage()}
          </motion.main>
        </AnimatePresence>

        <StudioFooter />
      </div>
    </MotionProvider>
  );
}

export default App;
