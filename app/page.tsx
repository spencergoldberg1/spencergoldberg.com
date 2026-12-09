import Link from "next/link";
import { StatusMark } from "@/components/chrome";
import { education, experience, practice, projects, site } from "@/content/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10">
      <section className="pb-20 pt-12 md:pb-28 md:pt-24">
        <h1 className="settle max-w-[14ch] text-[clamp(2.75rem,8.5vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
          {site.statement}
        </h1>
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-muted md:text-xl">{site.intro}</p>
      </section>

      <section id="work" aria-labelledby="work-h" className="scroll-mt-8">
        <h2 id="work-h" className="text-lg text-muted">
          Selected work
        </h2>
        <ul className="mt-4 border-t-2 border-ink">
          {projects.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={`/work/${p.slug}`}
                className="group grid gap-x-8 gap-y-1 py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_9rem] md:items-baseline"
              >
                <span className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-bold leading-tight tracking-[-0.02em] group-hover:text-accent">
                  {p.name}
                </span>
                <span className="text-muted">
                  <span className="block text-ink">{p.summary}</span>
                  {p.role}, {p.year}
                </span>
                <StatusMark status={p.status} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="practice-h" className="mt-28">
        <h2 id="practice-h" className="text-lg text-muted">
          How I run a build
        </h2>
        <div className="mt-6 grid gap-10 md:grid-cols-3">
          {practice.map((p) => (
            <div key={p.title}>
              <h3 className="text-2xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" aria-labelledby="exp-h" className="mt-28 scroll-mt-8">
        <h2 id="exp-h" className="text-lg text-muted">
          Experience
        </h2>
        <ul className="mt-4 border-t-2 border-ink">
          {experience.map((e) => (
            <li key={e.company} className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <div>
                <h3 className="text-2xl font-bold tracking-tight">{e.company}</h3>
                <p className="mt-1 text-muted">{[e.role, e.dates, e.place].filter(Boolean).join(", ")}</p>
              </div>
              <p className="max-w-[60ch] leading-relaxed">{e.note}</p>
            </li>
          ))}
          <li className="grid gap-x-8 gap-y-2 py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">{education.school}</h3>
              <p className="mt-1 text-muted">Education</p>
            </div>
            <p className="max-w-[60ch] leading-relaxed">
              {education.degree}. {education.honors}.
            </p>
          </li>
        </ul>
      </section>
    </div>
  );
}
