import { ArrowUpRight } from "lucide-react";
export default function Experience() {
  return (
    <section id="experience" className="block split">
      <h2>
        Experience<span>.</span>
      </h2>
      <div className="timeline">
        <article>
          <small>Internship</small>
          <h3>
            AI Developer Intern —{" "}
            <a href="https://www.reflexlabs.ai/">
              Reflex Labs <ArrowUpRight />
            </a>
          </h3>
        </article>
        <article>
          <small>Internship · January 2026 – February 2026 · 4 weeks</small>
          <h3>
            Software Team Intern —{" "}
            <a href="https://www.rootsindia.com/">
              Roots <ArrowUpRight />
            </a>
            , Ganapathy Main Branch
          </h3>
          <div className="tags">
            {["Power BI", "HRMS", "SAP"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
