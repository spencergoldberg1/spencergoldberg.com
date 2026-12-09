import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusMark } from "@/components/chrome";
import { getProject, projects, site } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-3 border-t border-line py-10 md:grid-cols-[minmax(0,3fr)_minmax(0,8fr)]">
      <h2 className="text-lg text-muted">{title}</h2>
      <div className="max-w-[64ch] text-lg leading-relaxed">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-6 md:px-10">
      <header className="pb-14 pt-10 md:pt-20">
        <Link href="/#work" className="no-print text-muted underline underline-offset-4 hover:text-ink">
          All work
        </Link>
        <h1 className="mt-6 text-[clamp(2.5rem,7vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
          {p.name}
        </h1>
        <p className="mt-5 max-w-[48ch] text-xl text-muted md:text-2xl">{p.summary}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
          <StatusMark status={p.status} />
          <span className="text-sm text-muted">
            {p.role}, {p.year}
          </span>
          {p.links.map((l) => (
            <a key={l.href} href={l.href} className="font-semibold text-accent underline underline-offset-4">
              {l.label}
            </a>
          ))}
        </div>
      </header>

      <Block title="The problem">
        <p>{p.problem}</p>
      </Block>

      <Block title="What I built">
        <ul className="space-y-4">
          {p.work.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </Block>

      {p.outcome.length > 0 && (
        <Block title="Outcome">
          <ul className="space-y-4">
            {p.outcome.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </Block>
      )}

      {p.stack.length > 0 && (
        <Block title="Built with">
          <p>{p.stack.join(", ")}</p>
        </Block>
      )}

      {site.draft && p.missing.length > 0 && (
        <aside className="no-print my-6 border-l-4 border-accent bg-surface p-6">
          <h2 className="font-bold">Still needed before publishing</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            {p.missing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </aside>
      )}

      <nav aria-label="Next project" className="no-print border-t-2 border-ink pt-8">
        <span className="text-muted">Next</span>
        <Link
          href={`/work/${next.slug}`}
          className="mt-1 block text-[clamp(1.6rem,3.4vw,2.6rem)] font-bold tracking-[-0.02em] hover:text-accent"
        >
          {next.name}
        </Link>
      </nav>
    </article>
  );
}
