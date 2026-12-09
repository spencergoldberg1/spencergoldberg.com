import Link from "next/link";
import { site } from "@/content/site";
import { ChatIcon, GitHubIcon, LinkedInIcon, Mark } from "@/components/icons";

type Section = "home" | "work";

/** Round icon buttons for the profiles that are filled in. */
export function SocialLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const items = [
    { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", href: site.github, Icon: GitHubIcon },
  ].filter((i) => i.href);
  const style =
    tone === "dark"
      ? "border-white/20 text-white hover:bg-white hover:text-ink"
      : "border-ink/10 bg-paper text-ink hover:border-accent hover:bg-accent hover:text-white";
  return (
    <ul className="flex gap-2">
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            className={`grid size-9 place-items-center rounded-full border transition-colors ${style}`}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Header({ active }: { active: Section }) {
  const nav = [
    { label: "Home", href: "/", key: "home" },
    { label: "Work", href: "/#work", key: "work" },
    { label: "Contact", href: "/#contact", key: "contact" },
  ];
  return (
    <header className="mx-auto flex w-full max-w-[72rem] items-center justify-between gap-4 px-5 pt-5 md:px-10 md:pt-7">
      <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
        <Mark className="size-8" />
        <span className="whitespace-nowrap">{site.name}</span>
      </Link>

      <nav aria-label="Main" className="no-print hidden items-center gap-1 rounded-full bg-paper/50 p-1 text-sm md:flex">
        {nav.map((n) => (
          <Link
            key={n.key}
            href={n.href}
            aria-current={n.key === active ? "page" : undefined}
            className={`rounded-full px-3.5 py-1.5 transition-colors ${
              n.key === active ? "bg-paper font-medium text-ink shadow-sm" : "text-muted hover:text-ink"
            }`}
          >
            {n.label}
          </Link>
        ))}
      </nav>

      <div className="no-print flex items-center gap-2">
        {site.linkedin && (
          <a
            href={site.linkedin}
            aria-label="LinkedIn"
            title="LinkedIn"
            className="hidden size-9 place-items-center rounded-full bg-paper text-ink shadow-sm transition-colors hover:bg-accent hover:text-white sm:grid"
          >
            <LinkedInIcon />
          </a>
        )}
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-accent py-1.5 pl-4 pr-1.5 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
        >
          Let&rsquo;s talk
          <span className="grid size-6 place-items-center rounded-full bg-cream text-accent">
            <ChatIcon />
          </span>
        </Link>
      </div>
    </header>
  );
}

/** The tinted band at the top of every page: header plus the page's own intro. */
export function Masthead({ active, children }: { active: Section; children: React.ReactNode }) {
  return (
    <div className="px-2.5 pt-2.5 md:px-4 md:pt-4">
      <div className="rounded-[1.5rem] bg-band md:rounded-[2.25rem]">
        <Header active={active} />
        <div className="mx-auto max-w-[72rem] px-5 pb-12 pt-12 md:px-10 md:pb-20 md:pt-20">{children}</div>
      </div>
    </div>
  );
}

export function Contact() {
  const links = [
    { label: "GitHub", href: site.github },
    { label: "Resume (PDF)", href: site.resume },
  ].filter((l) => l.href);
  return (
    <footer id="contact" className="mt-24 scroll-mt-4 px-2.5 pb-2.5 md:mt-32 md:px-4 md:pb-4">
      <div className="rounded-[1.5rem] bg-ink text-white md:rounded-[2.25rem]">
        <div className="mx-auto grid max-w-[72rem] gap-10 px-5 py-16 md:grid-cols-12 md:px-10 md:py-24">
          <div className="md:col-span-7">
            <Mark className="size-10" />
            <h2 className="mt-8 text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Have something that needs building?
            </h2>
          </div>
          <div className="flex flex-col gap-4 md:col-span-5 md:items-end md:justify-end">
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="text-lg font-medium underline decoration-white/30 underline-offset-8 hover:decoration-white"
              >
                {site.email}
              </a>
            )}
            <div className="flex flex-wrap gap-2 md:justify-end">
              {site.linkedin && (
                <a
                  href={site.linkedin}
                  className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-white"
                >
                  <LinkedInIcon className="size-4 text-accent" />
                  Connect on LinkedIn
                </a>
              )}
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium transition-colors hover:bg-white hover:text-ink"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <p className="text-sm text-white/55">{site.location}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
