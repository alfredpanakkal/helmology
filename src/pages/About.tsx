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
            I work at sea and build software for problems worth solving.
          </h1>
        </header>

        <div className="reading-measure self-end">
          <p
            className="text-[length:var(--type-lead)] leading-relaxed text-foreground"
            data-enter="2"
          >
            I’m Alfred Panakkal Jose. I work as a Third Officer on ocean-going tankers and build web applications.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Helmology is where I publish those projects. Some address maritime tasks; others are for work beyond the ship.
          </p>
        </div>
      </section>

      <section
        className="border-y border-border bg-secondary/50"
        aria-labelledby="origins-heading"
      >
        <div className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Why these projects exist</p>
            <h2
              id="origins-heading"
              className="mt-3 max-w-[11ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground"
            >
              Each project has a different job.
            </h2>
          </div>

          <div className="reading-measure space-y-6">
            <WordHighlight
              text="Helm.Warning puts NAVAREA warnings on a map; Helm.Ports makes the NGA World Port Index searchable; Helm.Almanac brings celestial-navigation references and calculations together; Helm.Tools provides bridge calculators; Helm.Seatime keeps voyage records and day-count planning together; and Helm.Pomodoro supports focused work sessions."
              accent="NGA World Port Index"
              className="text-[length:var(--type-lead)] leading-relaxed"
            />
            <p className="text-base leading-relaxed text-foreground">
              I build and maintain the applications independently, with each project shaped by the task it is meant to handle.
            </p>
            <figure className="overflow-hidden rounded-xl border border-border">
              <img
                src="/images/supporting/support-bridge-view.webp"
                alt="View across the bridge of a ship, with navigation and control equipment."
                width="1800"
                height="1200"
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
                A view from a ship’s bridge · Photo: Mert Kayalı / Pexels
              </figcaption>
            </figure>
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
