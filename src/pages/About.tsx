import { ArrowUpRight } from "lucide-react";
import { WordHighlight } from "@/components/WordHighlight";

const profiles = [
  {
    label: "Portfolio",
    detail: "alfred-panakkal.vercel.app",
    href: "https://alfred-panakkal.vercel.app",
  },
  {
    label: "LinkedIn",
    detail: "linkedin.com/in/alfredpanakkal",
    href: "https://www.linkedin.com/in/alfredpanakkal/",
  },
  {
    label: "GitHub",
    detail: "github.com/alfredpanakkal",
    href: "https://github.com/alfredpanakkal",
  },
  {
    label: "Helmology source",
    detail: "github.com/alfredpanakkal/helmology",
    href: "https://github.com/alfredpanakkal/helmology",
  },
] as const;

export function About() {
  return (
    <>
      <section className="site-container grid gap-10 py-[var(--section-space)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <header>
          <p className="eyebrow">About the developer</p>
          <h1
            className="mt-4 max-w-[16ch] text-[length:var(--type-display)] font-medium leading-[1.04] tracking-[-0.045em] text-foreground"
            data-enter="1"
          >
            Maritime software, informed by life on board.
          </h1>
        </header>

        <div className="reading-measure self-end">
          <p
            className="text-[length:var(--type-lead)] leading-relaxed text-foreground"
            data-enter="2"
          >
            I’m Alfred Panakkal Jose, a full-stack developer and serving Third
            Officer on ocean-going tankers.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Helmology is where I turn practical problems from my work at sea
            into focused tools for other seafarers.
          </p>
        </div>
      </section>

      <section
        className="border-y border-border bg-secondary/50"
        aria-labelledby="origins-heading"
      >
        <div className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="eyebrow">The thinking behind the tools</p>
            <h2
              id="origins-heading"
              className="mt-3 max-w-[11ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground"
            >
              Start with a real task at sea.
            </h2>
          </div>

          <div className="reading-measure space-y-6">
            <WordHighlight
              text="Each application starts with a practical need from life at sea and becomes a tool that a watchkeeper can use directly."
              accent="practical need"
              className="text-[length:var(--type-lead)] leading-relaxed"
            />
            <p className="text-base leading-relaxed text-foreground">
              Helm.Warning began with the work of checking navigational
              warnings across separate national sources. Helm.Ports began with
              the need to make the NGA World Port Index easier to search,
              filter and connect with useful port context.
            </p>
          </div>
        </div>
      </section>

      <section
        className="site-container py-[var(--section-space)]"
        aria-labelledby="profiles-heading"
      >
        <header className="mb-8 max-w-2xl">
          <p className="eyebrow">Elsewhere</p>
          <h2
            id="profiles-heading"
            className="mt-3 text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground"
          >
            Profiles and project source.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Follow the work or explore how Helmology is built.
          </p>
        </header>

        <ul className="divide-y divide-border border-y border-border">
          {profiles.map((profile) => (
            <li key={profile.label}>
              <a
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-16 items-center justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span className="min-w-0">
                  <span className="block text-base font-medium text-foreground">
                    {profile.label}
                  </span>
                  <span className="mt-1 block break-words text-sm text-muted-foreground">
                    {profile.detail}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  data-arrow
                  className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-[3px]"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
