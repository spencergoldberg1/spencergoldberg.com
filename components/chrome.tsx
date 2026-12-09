import Link from "next/link";
import { site } from "@/content/site";

const initials = site.name
  .split(" ")
  .map((w) => w[0])
  .join("");

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/85 backdrop-blur-md print:static">
      <div className="mx-auto flex w-full max-w-[72rem] items-center justify-between gap-4 px-5 py-3.5 md:px-10">
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label={`${site.name}, home`}>
          <span
            aria-hidden
            className="grid size-9 shrink-0 place-items-center rounded-lg bg-ink text-[0.8rem] font-extrabold tracking-tight text-white transition-colors group-hover:bg-accent"
          >
            {initials}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap font-bold tracking-tight">{site.name}</span>
            <span className="block truncate text-sm text-muted">{site.title}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="no-print flex items-center gap-5 text-[0.95rem] text-muted md:gap-7">
          <Link href="/#work" className="hidden hover:text-ink sm:inline">
            Work
          </Link>
          <Link href="/#capabilities" className="hidden hover:text-ink md:inline">
            Capabilities
          </Link>
          {site.github && (
            <a href={site.github} className="hidden hover:text-ink md:inline">
              GitHub
            </a>
          )}
          <Link
            href="/#contact"
            className="whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function StatusMark({ status }: { status: string }) {
  const live = status.startsWith("Live");
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span aria-hidden className={`size-2 rounded-full ${live ? "bg-live" : "bg-muted"}`} />
      {status}
    </span>
  );
}

export function Contact() {
  const links = [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
    { label: "Resume (PDF)", href: site.resume },
  ].filter((l) => l.href);
  return (
    <footer id="contact" className="mt-32 scroll-mt-16 bg-ink text-white">
      <div className="mx-auto max-w-[72rem] px-5 py-24 md:px-10">
        <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
          Have something that needs building?
        </h2>
        <div className="mt-12 flex flex-wrap items-baseline gap-x-10 gap-y-3 text-lg">
          {site.email && (
            <a
              href={`mailto:${site.email}`}
              className="font-semibold underline decoration-white/40 underline-offset-8 hover:decoration-white"
            >
              {site.email}
            </a>
          )}
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-semibold underline decoration-white/40 underline-offset-8 hover:decoration-white"
            >
              {l.label}
            </a>
          ))}
          <span className="text-white/60">{site.location}</span>
        </div>
      </div>
    </footer>
  );
}
