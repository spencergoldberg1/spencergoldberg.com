import Image from "next/image";
import Link from "next/link";
import { Masthead, SocialLinks } from "@/components/chrome";
import { projects, site } from "@/content/site";

const [first, ...rest] = site.name.split(" ");

export default function Home() {
  return (
    <>
      <Masthead active="home">
        <div className="grid gap-x-8 gap-y-8 md:grid-cols-12 md:gap-y-10 lg:items-end">
          <div className={`md:self-end ${site.photo ? "md:col-span-7 lg:col-span-5" : "md:col-span-7"}`}>
            <p className="text-sm text-muted">Hello, I&rsquo;m</p>
            <h1
              className={`settle mt-2 font-semibold leading-[0.92] tracking-[-0.045em] ${
                site.photo ? "text-[clamp(3rem,8vw,5.25rem)] lg:text-[clamp(3rem,6.4vw,5.25rem)]" : "text-[clamp(3rem,8vw,6.25rem)]"
              }`}
            >
              {first}
              <br />
              {rest.join(" ")}
            </h1>
            <div className="no-print mt-6 flex items-center gap-3 md:mt-8">
              <span className="text-sm text-muted">Find me online</span>
              <SocialLinks />
            </div>
          </div>

          {site.photo && (
            <div className="order-first md:order-none md:col-span-5 md:row-span-2 md:self-center lg:col-span-3 lg:row-span-1 lg:self-end">
              <div className="w-28 overflow-hidden rounded-[1.25rem] bg-band-deep shadow-[0_24px_48px_-28px_rgba(20,32,27,0.45)] md:ml-auto md:w-full md:max-w-[20rem] md:rounded-[1.5rem] lg:max-w-none">
                <Image
                  src={site.photo.src}
                  alt={site.photo.alt}
                  placeholder="blur"
                  quality={90}
                  priority
                  sizes="(min-width: 1152px) 240px, (min-width: 1024px) 22vw, (min-width: 768px) 320px, 112px"
                  className="aspect-square w-full object-cover md:aspect-[4/5]"
                />
              </div>
            </div>
          )}

          <div className={`lg:pb-2 ${site.photo ? "md:col-span-7 lg:col-span-4" : "md:col-span-5"}`}>
            <p className="max-w-[34ch] text-lg font-semibold leading-snug tracking-tight md:text-xl">{site.statement}</p>
            <p className="mt-3 max-w-[48ch] leading-relaxed text-muted">{site.intro}</p>
            <a
              href="#work"
              className="no-print mt-6 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Explore work
            </a>
          </div>
        </div>
      </Masthead>

      <div className="mx-auto max-w-[72rem] px-5 md:px-10">
        <section id="work" aria-labelledby="work-h" className="scroll-mt-6 pt-16 md:pt-24">
          <div className="flex items-end justify-between gap-6">
            <h2 id="work-h" className="text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em]">
              Work
            </h2>
            <p className="hidden max-w-[44ch] text-right text-sm leading-relaxed text-muted sm:block">
              Selected apps and websites I have worked on.
            </p>
          </div>

          <ul className="mt-8 grid gap-x-6 gap-y-12 md:mt-12 md:grid-cols-2 md:gap-x-8">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="group block">
                  <div className="overflow-hidden rounded-[1.25rem] bg-panel">
                    {p.cover ? (
                      <Image
                        src={p.cover.src}
                        alt={p.cover.alt}
                        style={{ objectPosition: p.cover.position }}
                        placeholder="blur"
                        quality={90}
                        priority={i === 0}
                        sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 92vw"
                        className="aspect-[5/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex aspect-[5/4] flex-col justify-between bg-band p-7 transition-colors duration-500 group-hover:bg-band-deep md:p-9">
                        <p className="text-sm text-muted">{p.client}</p>
                        <div>
                          <p className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">{p.name}</p>
                          {p.stack.length > 0 && (
                            <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
                              {p.stack.map((t) => (
                                <li key={t} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-accent">
                                  {t}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-medium tracking-tight">{p.name}</h3>
                    <p className="shrink-0 text-sm text-muted">{p.platform}</p>
                  </div>
                  <p className="mt-1 max-w-[52ch] text-muted">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
