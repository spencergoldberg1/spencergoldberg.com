import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-4 first:pt-0 last:border-b-0 last:pb-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-semibold leading-snug">{children}</dd>
    </div>
  );
}

const heading = "text-sm font-semibold uppercase tracking-[0.12em] text-muted";

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const screens = [p.cover, ...p.gallery].filter((s) => s?.src);

  return (
    <article className="mx-auto max-w-[72rem] px-5 md:px-10">
      <header className="pb-12 pt-10 md:pb-16 md:pt-16">
        <Link href="/#projects" className="no-print text-sm font-medium text-muted hover:text-ink">
          ← All projects
        </Link>
        <h1 className="mt-8 text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">{p.name}</h1>
        <p className="mt-5 max-w-[46ch] text-xl leading-snug text-muted md:text-2xl md:leading-snug">{p.summary}</p>
      </header>

      <div className="grid gap-12 border-t border-line pt-12 md:grid-cols-12 md:gap-x-12 md:pt-16">
        <div className="space-y-14 md:col-span-8">
          {p.problem && (
            <section aria-labelledby="about-h">
              <h2 id="about-h" className={heading}>
                About the project
              </h2>
              <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">{p.problem}</p>
            </section>
          )}

          {p.work.length > 0 && (
            <section aria-labelledby="did-h">
              <h2 id="did-h" className={heading}>
                What I did
              </h2>
              <ul className="mt-4 max-w-[62ch] space-y-3.5 text-lg leading-relaxed">
                {p.work.map((w) => (
                  <li key={w} className="flex gap-3.5">
                    <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-ink/40" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="md:col-span-4">
          <div className="rounded-2xl border border-line p-6 md:sticky md:top-24">
            <dl>
              <Detail label="Client">{p.client}</Detail>
              <Detail label="My role">{p.role}</Detail>
              <Detail label="Platform">{p.platform}</Detail>
              {p.stack.length > 0 && <Detail label="Technologies">{p.stack.join(", ")}</Detail>}
            </dl>
            {p.outcome && <p className="mt-5 border-t border-line pt-5 text-sm leading-relaxed text-muted">{p.outcome}</p>}
            {p.links.length > 0 && (
              <div className="mt-5 flex flex-col gap-2">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="rounded-full bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white transition-opacity hover:opacity-85"
                  >
                    Visit {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {screens.length > 0 && (
        <section aria-labelledby="shots-h" className="mt-20 md:mt-24">
          <h2 id="shots-h" className={heading}>
            Screenshots
          </h2>
          <div className={`mt-6 grid gap-5 ${screens.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {screens.map((g) => (
              <figure key={g.alt} className="overflow-hidden rounded-2xl border border-line bg-panel">
                <Image
                  src={g.src}
                  alt={g.alt}
                  placeholder="blur"
                  sizes="(min-width: 1152px) 540px, (min-width: 640px) 45vw, 90vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav aria-label="Next project" className="no-print mt-20 border-t border-line pt-8">
        <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6">
          <span>
            <span className="block text-sm text-muted">Next project</span>
            <span className="mt-1 block text-[clamp(1.6rem,3vw,2.25rem)] font-extrabold tracking-[-0.025em]">
              {next.name}
            </span>
          </span>
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-xl transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white"
          >
            →
          </span>
        </Link>
      </nav>
    </article>
  );
}
