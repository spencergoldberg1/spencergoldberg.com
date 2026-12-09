import Link from "next/link";
import { StatusMark } from "@/components/chrome";
import { capabilities, more, projects, site } from "@/content/site";

const num = (i: number) => String(i + 1).padStart(2, "0");

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-0.5 font-semibold leading-snug">{children}</dd>
    </div>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-[72rem] px-5 md:px-10">
      <section className="grid gap-x-10 gap-y-12 pb-16 pt-12 md:grid-cols-12 md:pb-24 md:pt-20">
        <div className="md:col-span-8">
          <h1 className="settle text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
            {site.statement}
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
            {site.intro}
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
            <Meta label="Based in">{site.location}</Meta>
            {capabilities.length > 0 && <Meta label="Works across">{capabilities.map((c) => c.title).join(", ")}</Meta>}
            <Meta label="Projects">{projects.length + more.length} shown here</Meta>
          </dl>
        </div>

        <nav aria-labelledby="index-h" className="no-print md:col-span-4 md:pt-2">
          <h2 id="index-h" className="text-sm font-semibold text-muted">
            Index
          </h2>
          <ol className="mt-3 border-t border-line">
            {[...projects.map((p) => ({ name: p.name, href: `#${p.slug}`, note: p.platform })),
              ...more.map((m) => ({ name: m.name, href: "#more", note: "More work" }))].map((e, i) => (
              <li key={e.name} className="border-b border-line">
                <a href={e.href} className="group flex items-baseline gap-3 py-3">
                  <span className="text-sm tabular-nums text-muted">{num(i)}</span>
                  <span className="flex-1 font-semibold group-hover:text-accent">{e.name}</span>
                  <span className="text-sm text-muted">{e.note}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      <section id="work" aria-labelledby="work-h" className="scroll-mt-24">
        <div className="flex items-baseline justify-between border-b-2 border-ink pb-4">
          <h2 id="work-h" className="text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold tracking-[-0.025em]">
            Selected work
          </h2>
          <p className="text-muted">{projects.length} case studies</p>
        </div>

        <ol>
          {projects.map((p, i) => (
            <li key={p.slug} id={p.slug} className="scroll-mt-20 grid gap-x-10 gap-y-6 border-b border-line py-12 md:grid-cols-12 md:py-16">
              <div className="md:col-span-3">
                <p className="text-sm font-semibold tabular-nums text-muted">{num(i)}</p>
                <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-1">
                  <Meta label="Client">{p.client}</Meta>
                  <Meta label="My role">{p.role}</Meta>
                  <Meta label="Platform">{p.platform}</Meta>
                  <Meta label="Status">
                    <StatusMark status={p.status} />
                  </Meta>
                </dl>
              </div>

              <div className="md:col-span-9">
                <h3 className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-none tracking-[-0.03em]">
                  <Link href={`/work/${p.slug}`} className="hover:text-accent">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-4 max-w-[48ch] text-xl leading-snug md:text-2xl md:leading-snug">{p.summary}</p>
                {p.problem && <p className="mt-5 max-w-[64ch] text-lg leading-relaxed text-muted">{p.problem}</p>}
                {p.stack.length > 0 && (
                  <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-full bg-panel px-3 py-1 text-sm font-medium">
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
                <Link
                  href={`/work/${p.slug}`}
                  className="no-print mt-8 inline-block font-semibold text-accent underline decoration-2 underline-offset-[6px]"
                >
                  Read the {p.name} case study
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {more.length > 0 && (
        <section id="more" aria-labelledby="more-h" className="mt-24 scroll-mt-24 md:mt-32">
          <div className="border-b-2 border-ink pb-4">
            <h2 id="more-h" className="text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold tracking-[-0.025em]">
              More work
            </h2>
          </div>
          <ol start={projects.length + 1}>
            {more.map((m, i) => (
              <li key={m.name} className="grid gap-x-10 gap-y-3 border-b border-line py-9 md:grid-cols-12">
                <div className="md:col-span-3">
                  <p className="text-sm font-semibold tabular-nums text-muted">{num(projects.length + i)}</p>
                  <p className="mt-4 font-semibold leading-snug">{m.meta}</p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-2xl font-bold tracking-tight">
                    {m.href ? (
                      <a href={m.href} className="underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-accent">
                        {m.name}
                      </a>
                    ) : (
                      m.name
                    )}
                  </h3>
                  <p className="mt-3 max-w-[64ch] text-lg leading-relaxed text-muted">{m.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {capabilities.length > 0 && (
        <section id="capabilities" aria-labelledby="cap-h" className="mt-24 scroll-mt-24 md:mt-32">
          <div className="border-b-2 border-ink pb-4">
            <h2 id="cap-h" className="text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold tracking-[-0.025em]">
              What I build
            </h2>
          </div>
          <dl className="grid gap-x-10 md:grid-cols-3">
            {capabilities.map((c) => (
              <div key={c.title} className="border-b border-line py-8 md:border-b-0">
                <dt className="text-xl font-bold tracking-tight">{c.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{c.body}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}
