import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Masthead } from "@/components/chrome";
import { Carousel } from "@/components/gallery";
import { getProject, projects } from "@/content/site";

/**
 * Opt out of instant-navigation validation: the page needs the slug at the top
 * to call notFound(), and doing that inside Suspense would turn real 404s into
 * 200s. Both project pages are still prerendered by generateStaticParams.
 */
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-medium leading-snug">{children}</dd>
    </div>
  );
}

const heading = "text-[clamp(1.4rem,2.2vw,1.75rem)] font-semibold tracking-[-0.025em]";

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <article>
      <Masthead active="work">
        <Link href="/#work" className="no-print text-sm text-muted hover:text-ink">
          ← All work
        </Link>
        <p className="mt-10 text-sm text-muted">{p.platform}</p>
        <h1 className="mt-2 text-[clamp(2.25rem,9vw,5rem)] font-semibold leading-[0.95] [overflow-wrap:anywhere] tracking-[-0.045em]">{p.name}</h1>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">{p.summary}</p>
      </Masthead>

      <div className="mx-auto max-w-[72rem] px-5 md:px-10">
        {p.cover && (
          <div className="mt-6 overflow-hidden rounded-[1.25rem] bg-panel md:mt-10">
            <Image
              src={p.cover.src}
              alt={p.cover.alt}
                        style={{ objectPosition: p.cover.position }}
              placeholder="blur"
              quality={90}
              priority
              sizes="(min-width: 1152px) 1072px, 92vw"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-x-12">
          <div className="space-y-12 md:col-span-8">
            {p.problem && (
              <section aria-labelledby="about-h">
                <h2 id="about-h" className={heading}>
                  About the project
                </h2>
                <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">{p.problem}</p>
              </section>
            )}

            {p.work.length > 0 && (
              <section aria-labelledby="did-h">
                <h2 id="did-h" className={heading}>
                  What I did
                </h2>
                <ul className="mt-5 max-w-[62ch]">
                  {p.work.map((w, i) => (
                    <li key={w} className="flex gap-5 border-t border-line py-4 text-lg leading-relaxed">
                      <span aria-hidden className="w-6 shrink-0 pt-[0.15em] text-sm tabular-nums text-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="md:col-span-4">
            <dl>
              <Detail label="Client">{p.client}</Detail>
              <Detail label="My role">{p.role}</Detail>
              {p.team && <Detail label="Team">{p.team}</Detail>}
              <Detail label="Platform">{p.platform}</Detail>
              {p.stack.length > 0 && <Detail label="Technologies">{p.stack.join(", ")}</Detail>}
            </dl>
            {p.outcome && <p className="border-t border-line pt-4 text-sm leading-relaxed text-muted">{p.outcome}</p>}
            {p.links.length > 0 && (
              <div className="mt-6 flex flex-col gap-2">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="rounded-full bg-accent px-4 py-2.5 text-center text-sm font-medium text-white transition-opacity hover:opacity-90"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
            {p.profile && (
              <a
                href={p.profile.href}
                className="mt-4 inline-block text-sm text-muted underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
              >
                {p.profile.label} ↗
              </a>
            )}
          </aside>
        </div>

        {p.gallery.length > 2 && <Carousel shots={p.gallery} />}

        {p.gallery.length > 0 && p.gallery.length <= 2 && (
          <section aria-label="More screens" className={`mt-16 grid gap-6 md:mt-24 ${p.gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
            {p.gallery.map((g) => (
              <figure key={g.alt} className="overflow-hidden rounded-[1.25rem] bg-panel">
                <Image
                  src={g.src}
                  alt={g.alt}
                        style={{ objectPosition: g.position }}
                  placeholder="blur"
                  quality={90}
                  sizes={p.gallery.length > 1 ? "(min-width: 1152px) 524px, (min-width: 768px) 46vw, 92vw" : "(min-width: 1152px) 1072px, 92vw"}
                  className={`w-full object-cover ${p.gallery.length > 1 ? "aspect-[5/4]" : "aspect-[16/9]"}`}
                />
              </figure>
            ))}
          </section>
        )}

        <nav aria-label="Next project" className="no-print mt-20 md:mt-28">
          <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6 rounded-[1.25rem] bg-band p-6 md:p-8">
            <span>
              <span className="block text-sm text-muted">Next project</span>
              <span className="mt-1 block text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.03em]">{next.name}</span>
            </span>
            <span
              aria-hidden
              className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-xl transition-colors group-hover:bg-accent group-hover:text-white"
            >
              →
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
