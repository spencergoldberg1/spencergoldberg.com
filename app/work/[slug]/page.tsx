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
    <div className="border-t border-line pt-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 text-lg font-semibold leading-snug">{children}</dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-4 py-12 md:grid-cols-12 md:py-16">
      <h2 className="text-[clamp(1.6rem,2.8vw,2.25rem)] font-extrabold leading-tight tracking-[-0.025em] md:col-span-4">
        {title}
      </h2>
      <div className="max-w-[62ch] text-lg leading-relaxed md:col-span-8 md:text-xl md:leading-relaxed">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <article className="mx-auto max-w-[84rem] px-5 md:px-10">
      <header className="pb-10 pt-8 md:pb-14 md:pt-16">
        <Link href="/#work" className="no-print text-muted underline underline-offset-4 hover:text-ink">
          All work
        </Link>
        <h1 className="mt-6 text-[clamp(3rem,9vw,7.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">{p.name}</h1>
        <p className="mt-6 max-w-[40ch] text-xl leading-snug text-muted md:text-3xl md:leading-snug">{p.summary}</p>
      </header>

      <div className="overflow-hidden rounded-2xl bg-panel md:rounded-[2rem]">
        <Image
          src={p.cover.src}
          alt={p.cover.alt}
          placeholder="blur"
          priority
          sizes="(min-width: 1400px) 1264px, 95vw"
          className="aspect-[4/3] w-full object-cover"
        />
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 md:mt-14 md:grid-cols-5">
        <Fact label="Client">{p.client}</Fact>
        <Fact label="My role">{p.role}</Fact>
        <Fact label="Platform">{p.platform}</Fact>
        <Fact label="Status">
          <StatusMark status={p.status} />
        </Fact>
        <Fact label="Built with">{p.stack.join(", ")}</Fact>
      </dl>

      <div className="mt-6 divide-y divide-line md:mt-10">
        <Block title="The problem">
          <p>{p.problem}</p>
        </Block>

        <Block title="What I built">
          <ul className="space-y-5">
            {p.work.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </Block>

        {(p.outcome || p.links.length > 0) && (
          <Block title="Outcome">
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
          </Block>
        )}
      </div>

      {p.gallery.length > 0 && (
        <section aria-label="Screens" className={`grid gap-4 md:gap-6 ${p.gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
          {p.gallery.map((g) => (
            <figure key={g.alt} className="overflow-hidden rounded-2xl bg-panel md:rounded-[1.75rem]">
              <Image
                src={g.src}
                alt={g.alt}
                placeholder="blur"
                sizes={p.gallery.length > 1 ? "(min-width: 768px) 50vw, 95vw" : "(min-width: 1400px) 1264px, 95vw"}
                className={`w-full object-cover ${p.gallery.length > 1 ? "aspect-[4/3]" : "aspect-[4/3]"}`}
              />
            </figure>
          ))}
        </section>
      )}

      <nav aria-label="Next project" className="no-print mt-24 border-t-2 border-ink pt-8">
        <p className="text-muted">Next project</p>
        <Link
          href={`/work/${next.slug}`}
          className="mt-2 block text-[clamp(2.25rem,6vw,4.75rem)] font-extrabold leading-none tracking-[-0.03em] hover:text-accent"
        >
          {next.name}
        </Link>
      </nav>
    </article>
  );
}
