import Image from "next/image";
import Link from "next/link";
import { StatusMark } from "@/components/chrome";
import { capabilities, more, projects, site } from "@/content/site";

export default function Home() {
  return (
    <div className="mx-auto max-w-[84rem] px-5 md:px-10">
      <section className="grid gap-8 pb-16 pt-10 md:grid-cols-12 md:items-end md:pb-24 md:pt-20">
        <h1 className="settle text-[clamp(2.75rem,7.6vw,6.75rem)] font-extrabold leading-[0.94] tracking-[-0.04em] md:col-span-9">
          {site.statement}
        </h1>
        <p className="max-w-[36ch] text-lg leading-relaxed text-muted md:col-span-3 md:pb-3">{site.intro}</p>
      </section>

      <section id="work" aria-label="Selected work" className="scroll-mt-6">
        <ul className="space-y-20 md:space-y-28">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="group block">
                <div className="overflow-hidden rounded-2xl bg-panel md:rounded-[2rem]">
                  <Image
                    src={p.cover.src}
                    alt={p.cover.alt}
                    placeholder="blur"
                    priority={i === 0}
                    sizes="(min-width: 1400px) 1264px, 95vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="mt-6 grid gap-x-10 gap-y-3 md:mt-8 md:grid-cols-12">
                  <h2 className="text-[clamp(2rem,4.6vw,3.75rem)] font-extrabold leading-none tracking-[-0.03em] group-hover:text-accent md:col-span-5">
                    {p.name}
                  </h2>
                  <p className="max-w-[44ch] text-lg leading-snug md:col-span-4 md:text-xl">{p.summary}</p>
                  <dl className="space-y-1 text-muted md:col-span-3 md:text-right">
                    <dt className="sr-only">Role</dt>
                    <dd>{p.role}</dd>
                    <dt className="sr-only">Platform and status</dt>
                    <dd className="flex gap-x-3 md:justify-end">
                      <span>{p.platform}</span>
                      <StatusMark status={p.status} />
                    </dd>
                  </dl>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-h" className="mt-28 md:mt-36">
        <h2 id="more-h" className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold tracking-[-0.025em]">
          More work
        </h2>
        <ul className="mt-6 border-t-2 border-ink">
          {more.map((m) => (
            <li key={m.name} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-12 md:items-baseline">
              <h3 className="text-2xl font-bold tracking-tight md:col-span-4">
                {m.href ? (
                  <a href={m.href} className="underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-accent">
                    {m.name}
                  </a>
                ) : (
                  m.name
                )}
              </h3>
              <p className="max-w-[58ch] leading-relaxed md:col-span-5">{m.summary}</p>
              <p className="text-muted md:col-span-3 md:text-right">{m.meta}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cap-h" className="mt-28 md:mt-36">
        <h2 id="cap-h" className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold tracking-[-0.025em]">
          What I build
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {capabilities.map((c) => (
            <div key={c.title} className="rounded-2xl bg-panel p-7 md:p-9">
              <h3 className="text-2xl font-bold tracking-tight">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{c.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
