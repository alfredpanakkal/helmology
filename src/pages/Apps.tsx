import { ArrowUpRight } from "lucide-react";
import { WordHighlight } from "@/components/WordHighlight";
import { apps, seriesProjects } from "@/data/apps";

function ProductVisual({ id, name, href }: { id: string; name: string; href: string }) {
  if (id === "warning") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={"Open " + name}
        className="product-visual focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <img
          src="https://navarea.helmology.com/og-preview.png"
          alt="Preview of Helm.Warning’s NAVAREA navigational warnings map"
          width="1200"
          height="630"
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] object-cover"
        />
      </a>
    );
  }

  if (id !== "ports" && id !== "seatime" && id !== "pomodoro") return null;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <iframe
        src={href}
        title={`Live ${name} product interface preview`}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-[22rem] w-full border-0 bg-background sm:h-[27rem]"
      />
    </div>
  );
}

export function Apps() {
  return (
    <>
      <section className="site-container py-[var(--section-space)]">
        <header className="max-w-4xl">
          <p className="eyebrow">The Helm series · Live applications</p>
          <h1
            className="mt-4 text-[length:var(--type-display)] font-medium leading-[1.04] tracking-[-0.045em] text-foreground"
            data-enter="1"
          >
            Tools for navigation, port research, sea-time tracking, and focused work.
          </h1>
          <p className="reading-measure mt-6 text-[length:var(--type-lead)] leading-relaxed text-muted-foreground" data-enter="2">
            Helm.Warning maps all 21 NAVAREA regions; Helm.Ports makes the NGA World Port Index searchable; Helm.Seatime tracks voyages and NRI days; Helm.Pomodoro structures focused work sessions.
          </p>
        </header>
      </section>

      <section
        className="site-container"
        aria-labelledby="available-apps-heading"
      >
        <header className="mb-8 border-b border-border pb-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="available-apps-heading"
              className="text-[length:var(--type-h2)] font-medium tracking-tight text-foreground"
            >
              Live applications
            </h2>
            <p className="eyebrow">{apps.length} live tools</p>
          </div>
          <WordHighlight
            text="Check navigational warnings, research port information, track sea time, or structure focused work sessions."
            accent="structure focused work sessions"
            className="mt-4 max-w-2xl text-[length:var(--type-lead)] leading-relaxed"
          />
        </header>

        <div className="divide-y divide-border">
          {apps.map((app) => (
            <article
              key={app.id}
              className="grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 lg:py-16"
              aria-labelledby={`app-${app.id}-heading`}
            >
              <div className="min-w-0">
                <p className="eyebrow">{app.status} · {app.metadataPrimary}</p>
                <h3
                  id={`app-${app.id}-heading`}
                  className="mt-3 text-[length:var(--type-h2)] font-medium tracking-tight text-foreground"
                >
                  {app.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {app.summary}
                </p>

                <a
                  href={app.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  Open {app.name}
                  <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" />
                </a>
              </div>

              <div className="min-w-0 self-start lg:col-start-2 lg:row-start-1 lg:row-span-2">
                <ProductVisual id={app.id} name={app.name} href={app.href} />
              </div>

              <div className="min-w-0">
                <div className="border-t border-border pt-6">
                  <h4 className="eyebrow">The problem it addresses</h4>
                  <p className="mt-3 text-base leading-relaxed text-foreground">
                    {app.problem}
                  </p>
                </div>

                <div className="mt-8">
                  <h4 className="eyebrow">What it does</h4>
                  <ul className="mt-3 list-disc space-y-2 pl-4 marker:text-accent-foreground">
                    {app.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-base leading-relaxed text-muted-foreground"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-border pt-5">
                  <h4 className="eyebrow">Technology</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {app.stack}
                  </p>
                </div>

                {app.id === "warning" && (
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    Situational awareness only. Always verify navigational
                    information against current official notices and onboard
                    publications.
                  </p>
                )}

                {app.id === "seatime" && (
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    NRI calculations are planning estimates, not tax advice or a determination of residential status.
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/50">
        <div className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="eyebrow">In development</p>
            <h2 className="mt-3 max-w-[12ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground">
              More tools for the Helm series.
            </h2>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {seriesProjects.map((project) => (
              <li
                key={project.id}
                className="flex min-h-14 items-center justify-between gap-4 py-4"
              >
                <span className="text-base font-medium text-foreground">
                  {project.name}
                </span>
                <span className="eyebrow shrink-0">{project.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
