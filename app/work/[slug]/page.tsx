import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusMark } from "@/components/chrome";
import { getProject, projects } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-semibold leading-snug">{children}</dd>
    </div>
  );
}

function Step({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line py-10 md:py-14">
      <p className="text-sm font-semibold tabular-nums text-muted">{String(n).padStart(2, "0")}</p>
      <h2 id={`${id}-h`} className="mt-2 text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold leading-tight tracking-[-0.025em]">
        {title}
      </h2>
      <div className="mt-5 max-w-[64ch] text-lg leading-relaxed">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const screens = [p.cover, ...p.gallery].filter((s) => s?.src);

  const steps = [
    p.problem && { id: "problem", title: "The problem" },
    p.work.length > 0 && { id: "built", title: "What I built" },
    (p.outcome || p.links.length > 0) && { id: "outcome", title: "Outcome" },
    screens.length > 0 && { id: "screens", title: "Screens" },
  ].filter(Boolean) as { id: string; title: string }[];
  const n = (id: string) => steps.findIndex((s) => s.id === id) + 1;

  return (
    <article className="mx-auto max-w-[72rem] px-5 md:px-10">
      <header className="pb-10 pt-6 md:pb-14 md:pt-12">
        <Link href="/#work" className="no-print text-muted underline underline-offset-4 hover:text-ink">
          All work
        </Link>
        <h1 className="mt-6 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.96] tracking-[-0.04em]">{p.name}</h1>
        <p className="mt-5 max-w-[44ch] text-xl leading-snug text-muted md:text-2xl md:leading-snug">{p.summary}</p>

        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 md:grid-cols-5">
          <Fact label="Client">{p.client}</Fact>
          <Fact label="My role">{p.role}</Fact>
          <Fact label="Platform">{p.platform}</Fact>
          <Fact label="Status">
            <StatusMark status={p.status} />
          </Fact>
          {p.stack.length > 0 && <Fact label="Built with">{p.stack.join(", ")}</Fact>}
        </dl>
      </header>

      <div className="md:grid md:grid-cols-12 md:gap-x-10">
        <nav aria-label="On this page" className="no-print hidden md:col-span-3 md:block">
          <ol className="sticky top-24 space-y-2 border-t border-line pt-10 text-muted">
            {steps.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex gap-3 hover:text-ink">
                  <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="md:col-span-9">
          {p.problem && (
            <Step id="problem" n={n("problem")} title="The problem">
              <p>{p.problem}</p>
            </Step>
          )}

          {p.work.length > 0 && (
            <Step id="built" n={n("built")} title="What I built">
              <ol className="space-y-4">
                {p.work.map((w, i) => (
                  <li key={w} className="flex gap-4">
                    <span aria-hidden className="mt-[0.2em] text-sm font-semibold tabular-nums text-muted">
                      {i + 1}.
                    </span>
                    <span>{w}</span>
                  </li>
                ))}
              </ol>
            </Step>
          )}

          {(p.outcome || p.links.length > 0) && (
            <Step id="outcome" n={n("outcome")} title="Outcome">
              {p.outcome && <p>{p.outcome}</p>}
              {p.links.length > 0 && (
                <p className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      className="font-semibold text-accent underline decoration-2 underline-offset-[6px]"
                    >
                      Visit {l.label}
                    </a>
                  ))}
                </p>
              )}
            </Step>
          )}

          {screens.length > 0 && (
            <Step id="screens" n={n("screens")} title="Screens">
              <div className={`grid gap-4 ${screens.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {screens.map((g) => (
                  <figure key={g.alt}>
                    <div className="overflow-hidden rounded-xl border border-line bg-panel">
                      <Image
                        src={g.src}
                        alt={g.alt}
                        placeholder="blur"
                        sizes="(min-width: 1152px) 380px, (min-width: 640px) 45vw, 90vw"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-sm leading-snug text-muted">{g.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </Step>
          )}
        </div>
      </div>

      <nav aria-label="Next project" className="no-print mt-16 border-t-2 border-ink pt-8">
        <p className="text-muted">Next project</p>
        <Link
          href={`/work/${next.slug}`}
          className="mt-2 inline-block text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-none tracking-[-0.03em] hover:text-accent"
        >
          {next.name}
        </Link>
      </nav>
    </article>
  );
}
