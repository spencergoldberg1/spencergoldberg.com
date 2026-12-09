import Link from "next/link";
import { site, type Status } from "@/content/site";

export function DraftBanner() {
  if (!site.draft) return null;
  return (
    <div className="no-print bg-ink px-6 py-2 text-center text-sm text-white">
      Draft. Content is still being confirmed and this site is hidden from search engines.
    </div>
  );
}

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-baseline justify-between px-6 py-6 md:px-10">
      <Link href="/" className="whitespace-nowrap text-lg font-bold tracking-tight">
        {site.name}
      </Link>
      <nav aria-label="Main" className="no-print flex gap-4 text-[0.95rem] sm:gap-6 text-muted">
        <Link href="/#work" className="hover:text-ink">Work</Link>
        <Link href="/#experience" className="hover:text-ink">Experience</Link>
        <Link href="/#contact" className="hover:text-ink">Contact</Link>
      </nav>
    </header>
  );
}

const dot: Record<Status, string> = {
  Live: "bg-live",
  "In development": "border-2 border-accent",
  "Product work": "bg-muted",
};

export function StatusMark({ status }: { status: Status }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm text-muted">
      <span aria-hidden className={`size-2.5 rounded-full ${dot[status]}`} />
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
  const big =
    "mt-3 block break-words text-[clamp(1.6rem,5vw,3.5rem)] font-extrabold leading-tight tracking-tight";
  return (
    <footer id="contact" className="mt-28 bg-ink text-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
        <h2 className="text-lg text-white/70">Get in touch</h2>
        {site.email ? (
          <a
            href={`mailto:${site.email}`}
            className={`${big} underline decoration-white/30 decoration-2 underline-offset-8 hover:decoration-white`}
          >
            {site.email}
          </a>
        ) : (
          <p className={big}>{site.name}</p>
        )}
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-white/80">
          <span>{site.location}</span>
          {links.map((l) => (
            <a key={l.label} href={l.href} className="underline underline-offset-4 hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
