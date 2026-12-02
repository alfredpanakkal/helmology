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
      <section className="site-container grid gap-10 py-[var(--section-space)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
        <div>
          <p className="eyebrow">About the developer</p>
          <h1 className="mt-4 max-w-[11ch] text-[length:var(--type-display)] font-medium leading-[1.04] tracking-[-0.045em] text-foreground" data-enter="1">
            A seafarer’s perspective on maritime software.
          </h1>
        </div>

        <div className="reading-measure self-end">
          <p className="text-[length:var(--type-lead)] leading-relaxed text-foreground" data-enter="2">
            Alfred Panakkal Jose is a full-stack developer and serving Third
            Officer with an ocean-going tanker background.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Helmology is the home of the Helm series: practical maritime
            applications shaped by problems encountered in day-to-day work at
            sea.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
          <div>
            <p className="eyebrow">Why the Helm series exists</p>
            <h2 className="mt-3 max-w-[11ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground">
              Real problems first.
            </h2>
          </div>

          <div className="reading-measure space-y-6">
            <WordHighlight className="text-[length:var(--type-lead)] leading-relaxed">
              Each application starts with a <span className="word-highlight__accent">practical need</span> from life at sea and becomes a tool that a watchkeeper can use directly.
            </WordHighlight>
            <p className="text-base leading-relaxed text-foreground">
              Helm.Warning began with the work of checking navigational
              warnings across separate national sources. Helm.Ports began with
              the need to make the NGA World Port Index easier to search,
              filter and connect with useful port context.
            </p>
          </div>
        </div>
      </section>

      <section className="site-container py-[var(--section-space)]">
        <header className="mb-8 max-w-2xl">
          <p className="eyebrow">Find the work</p>
          <h2 className="mt-3 text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground">
            Professional profiles and projects.
          </h2>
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
                <span>
                  <span className="block text-base font-medium text-foreground">
                    {profile.label}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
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
