import Link from "next/link";
import { more, projects, site } from "@/content/site";

function Tags({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="rounded-md border border-line px-2 py-0.5 text-[0.8rem] font-medium text-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-[72rem] px-5 md:px-10">
      <section className="max-w-[50rem] pb-16 pt-14 md:pb-24 md:pt-24">
        <p className="text-sm font-medium text-muted">{site.location}</p>
        <h1 className="settle mt-4 text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">
          {site.statement}
        </h1>
        <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
          {site.intro}
        </p>
        <div className="no-print mt-9 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-85"
          >
            View projects
          </a>
          {site.github && (
            <a
              href={site.github}
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-ink"
            >
              GitHub
            </a>
          )}
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-h" className="scroll-mt-24">
        <h2 id="projects-h" className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
          Projects
        </h2>

        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-7 transition-[border-color,box-shadow] hover:border-ink/30 hover:shadow-[0_12px_32px_-16px_rgba(16,26,51,0.25)] md:p-8"
              >
                <p className="text-sm text-muted">
                  {p.client} · {p.platform}
                </p>
                <h3 className="mt-3 text-[1.75rem] font-extrabold leading-tight tracking-[-0.025em]">{p.name}</h3>
                <p className="mt-3 text-lg leading-snug">{p.summary}</p>
                <p className="mt-5 text-sm">
                  <span className="text-muted">Role </span>
                  <span className="font-semibold">{p.role}</span>
                </p>
                <div className="mt-auto flex items-end justify-between gap-4 pt-7">
                  <Tags items={p.stack} />
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-lg transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white"
                  >
                    →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {more.length > 0 && (
        <section id="more" aria-labelledby="more-h" className="mt-20 scroll-mt-24 md:mt-28">
          <h2 id="more-h" className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
            Other projects
          </h2>
          <ul className="mt-6 border-t border-line">
            {more.map((m) => (
              <li key={m.name} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-12 md:items-baseline">
                <div className="md:col-span-4">
                  <h3 className="text-xl font-bold tracking-tight">
                    {m.href ? (
                      <a href={m.href} className="group inline-flex items-baseline gap-1.5">
                        <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ink">
                          {m.name}
                        </span>
                        <span aria-hidden className="text-base text-muted">
                          ↗
                        </span>
                      </a>
                    ) : (
                      m.name
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{m.meta}</p>
                </div>
                <p className="max-w-[62ch] leading-relaxed text-muted md:col-span-8">{m.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
