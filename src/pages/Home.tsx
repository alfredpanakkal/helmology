import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { apps, seriesProjects } from "@/data/apps";

export function Home() {
  const warning = apps.find((app) => app.id === "warning");
  const ports = apps.find((app) => app.id === "ports");
  const seatime = apps.find((app) => app.id === "seatime");
  const pomodoro = apps.find((app) => app.id === "pomodoro");

  if (!warning || !ports || !seatime || !pomodoro) return null;

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border bg-background">
        <div aria-hidden className="pointer-events-none absolute inset-0 hero-grid" />
        <div className="site-container relative z-10 grid min-h-[calc(100svh_-_4rem)] items-center gap-10 py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.75fr)] lg:gap-16">
          <div className="max-w-3xl">
            <p className="eyebrow" data-enter="1">The Helm series</p>
            <h1 className="mt-6 max-w-[16ch] text-[length:var(--type-display)] font-medium leading-[1.04] tracking-[-0.045em] text-foreground"
              data-enter="2">
              Maritime software for working seafarers.
            </h1>
            <p className="reading-measure mt-6 text-[length:var(--type-lead)] leading-relaxed text-muted-foreground"
              data-enter="3">
              Practical tools for navigation, port research, sea-time tracking, and focused work — built by a serving seafarer.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3"
              data-enter="4">
              <Button asChild>
                <a href={warning.href} target="_blank" rel="noreferrer">
                  Open Helm.Warning
                  <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="/apps">Explore the apps</a>
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-border pt-6"
              data-enter="5">
              <div>
                <p className="text-3xl font-medium tracking-tight text-foreground">
                  {warning.metadataPrimary}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  NAVAREA coverage
                </p>
              </div>
              <div>
                <p className="text-3xl font-medium tracking-tight text-foreground">
                  {apps.length}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Live maritime tools
                </p>
              </div>
            </div>
          </div>

          <a
            href={warning.href}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Helm.Warning NAVAREA map"
            data-enter-media
            className="product-visual focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <img
              src="https://navarea.helmology.com/og-preview.png"
              alt="Helm.Warning NAVAREA navigational warnings map"
              width="1200"
              height="630"
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/9] object-cover"
            />
          </a>
        </div>
      </section>

      <section
        id="products"
        className="site-container py-[var(--section-space)]"
        aria-labelledby="products-heading"
      >
        <header className="mb-10 max-w-2xl">
          <p className="eyebrow">Live products</p>
          <h2
            id="products-heading"
            className="mt-3 text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground"
          >
            Tools for navigation, sea-time tracking, and focused work.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Explore the live tools, see what each one does, and open the application directly.
          </p>
        </header>

        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-2 xl:gap-10">
          <article className="min-w-0">
            <p className="eyebrow">{warning.status}</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-foreground">
              {warning.name}
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              {warning.summary}
            </p>
            <a
              href={warning.href}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Open Helm.Warning
              <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" />
            </a>
            <ul className="mt-7 space-y-3 border-t border-border pt-5">
              {warning.features.slice(2).map((feature) => (
                <li
                  key={feature}
                  className="text-base leading-relaxed text-muted-foreground"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </article>

          <article className="min-w-0">
            <p className="eyebrow">{ports.status}</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-foreground">
              {ports.name}
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              {ports.summary}
            </p>
            <a
              href={ports.href}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Open Helm.Ports
              <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" />
            </a>
            <div className="mt-7 overflow-hidden rounded-xl border border-border bg-card">
              <iframe
                src={ports.href}
                title="Live Helm.Ports world port directory preview"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-[22rem] w-full border-0 bg-background sm:h-[25rem]"
              />
            </div>
          </article>

          <article className="min-w-0">
            <p className="eyebrow">{seatime.status}</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-foreground">
              {seatime.name}
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              {seatime.summary}
            </p>
            <a
              href={seatime.href}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Open Helm.Seatime
              <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" />
            </a>
            <div className="mt-7 overflow-hidden rounded-xl border border-border bg-card">
              <iframe
                src={seatime.href}
                title="Live Helm.Seatime sea-time and NRI tracker preview"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-[22rem] w-full border-0 bg-background sm:h-[25rem]"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Offline guest mode stores voyage records on the device. The NRI predictor is a planning estimate, not a tax-status determination.
            </p>
          </article>

          <article className="min-w-0">
            <p className="eyebrow">{pomodoro.status}</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-foreground">
              {pomodoro.name}
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              {pomodoro.summary}
            </p>
            <a
              href={pomodoro.href}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Open Helm.Pomodoro
              <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" />
            </a>
            <div className="mt-7 overflow-hidden rounded-xl border border-border bg-card">
              <iframe
                src={pomodoro.href}
                title="Live Helm.Pomodoro focus timer preview"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-[22rem] w-full border-0 bg-background sm:h-[25rem]"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Optional focus soundscapes run locally in the browser.
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Why Helmology exists</p>
            <div className="mt-3">
              <h2 data-moment="liquid-type" className="mo-lt__type">
                Software shaped by watchkeeping.
              </h2>
            </div>
          </div>
          <div className="reading-measure">
            <p className="text-base leading-relaxed text-foreground">
              Helmology develops tools for tasks that take time on board: checking navigational warnings, finding port details, keeping voyage records organised, and building focused work habits.
            </p>
            <a
              href="/about"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              About the developer
              <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="site-container py-[var(--section-space)]">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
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
