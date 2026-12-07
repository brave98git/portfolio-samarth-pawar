import { motion } from "framer-motion";
import { Calendar, ExternalLink } from "lucide-react";
import { experiences, type ExperienceItem } from "../../data/experience";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function formatExperiencePeriod(exp: ExperienceItem): string {
  if (!exp.startDate) {
    return exp.period || "";
  }

  const [startYearStr, startMonthStr] = exp.startDate.split("-");
  const startYear = parseInt(startYearStr, 10);
  const startMonthIdx = parseInt(startMonthStr, 10) - 1;
  const startLabel = `${MONTH_NAMES[startMonthIdx]} ${startYear}`;

  const now = new Date();
  let endYear = now.getFullYear();
  let endMonthIdx = now.getMonth();
  let endLabel = "Present";

  if (exp.endDate) {
    const [endYearStr, endMonthParsed] = exp.endDate.split("-");
    endYear = parseInt(endYearStr, 10);
    endMonthIdx = parseInt(endMonthParsed, 10) - 1;
    endLabel = `${MONTH_NAMES[endMonthIdx]} ${endYear}`;
  }

  // Calculate inclusive month duration
  let totalMonths = (endYear - startYear) * 12 + (endMonthIdx - startMonthIdx) + 1;
  if (totalMonths <= 0) totalMonths = 1;

  const years = Math.floor(totalMonths / 12);
  const remainingMonths = totalMonths % 12;

  const durationParts: string[] = [];
  if (years > 0) {
    durationParts.push(`${years} ${years === 1 ? "year" : "years"}`);
  }
  if (remainingMonths > 0) {
    durationParts.push(`${remainingMonths} ${remainingMonths === 1 ? "month" : "months"}`);
  }

  const durationStr = durationParts.join(" ");

  return `${startLabel} – ${endLabel}${durationStr ? ` (${durationStr})` : ""}`;
}

const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen flex items-center px-6 md:px-12 lg:px-24 py-24"
    >
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-zinc-500 dark:text-zinc-500 font-mono text-sm mb-8">02 — Experience</p>

          <h2 className="text-3xl md:text-5xl font-light mb-10 text-zinc-900 dark:text-white">
            Work Experience
          </h2>

          <div className="relative pl-5 md:pl-8 space-y-6 before:content-[''] before:absolute before:left-[6px] md:before:left-[9px] before:top-2 before:bottom-2 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative border border-zinc-200 bg-white/70 hover:border-zinc-300 dark:border-zinc-900 dark:bg-zinc-950/40 dark:hover:border-zinc-800 rounded-lg p-4 md:p-6 transition shadow-sm dark:shadow-none"
              >
                {/* Timeline node */}
                <span
                  className={`absolute -left-[19px] md:-left-[29px] top-6 w-3 h-3 rounded-full border-2 ${
                    exp.isCurrent
                      ? "bg-emerald-500 border-emerald-200 dark:border-emerald-950 shadow-[0_0_10px_rgba(16,185,129,0.6)]"
                      : "bg-zinc-300 dark:bg-zinc-700 border-[#fafafa] dark:border-black"
                  }`}
                />
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-3 pb-3 border-b border-zinc-200 dark:border-zinc-900">
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="text-lg md:text-xl font-light text-zinc-900 dark:text-white">
                        {exp.role}
                      </h3>
                      {exp.isCurrent && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 font-mono text-xs flex flex-wrap items-center gap-x-1.5 gap-y-1">
                      <span>{exp.company}</span>
                      <span className="text-zinc-400 dark:text-zinc-600">·</span>
                      <span className="text-zinc-500">{exp.type}</span>
                      {exp.url && (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-white underline underline-offset-4 ml-1"
                        >
                          <span>{exp.url.replace(/^https?:\/\//, "")}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-zinc-500 font-mono text-xs shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatExperiencePeriod(exp)}</span>
                  </div>
                </div>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-3 leading-relaxed">
                  {exp.description}
                </p>

                {exp.highlights.length > 0 && (
                  <ul className="space-y-1.5 mb-4">
                    {exp.highlights.slice(0, 2).map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="text-zinc-600 dark:text-zinc-400 text-xs md:text-sm leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-zinc-400 dark:text-zinc-600 select-none shrink-0">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-zinc-700 bg-zinc-100 border border-zinc-200 dark:text-zinc-400 dark:bg-zinc-900/80 dark:border-zinc-800/80 px-2.5 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
