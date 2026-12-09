import Link from "next/link";
import { site } from "@/content/site";

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-[84rem] items-baseline justify-between px-5 py-6 md:px-10">
      <Link href="/" className="whitespace-nowrap text-lg font-bold tracking-tight">
        {site.name}
      </Link>
      <nav aria-label="Main" className="no-print flex gap-5 text-[0.95rem] text-muted sm:gap-8">
        <Link href="/#work" className="hover:text-ink">Work</Link>
        <Link href="/#contact" className="hover:text-ink">Contact</Link>
      </nav>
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
    <footer id="contact" className="mt-32 bg-ink text-white">
      <div className="mx-auto max-w-[84rem] px-5 py-24 md:px-10">
        <h2 className="max-w-[16ch] text-[clamp(2.25rem,6vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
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
