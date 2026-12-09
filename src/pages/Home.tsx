import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { apps, seriesProjects } from "@/data/apps";
import { ProductPreview } from "@/components/ProductPreview";

export function Home() {
  const warning = apps.find((app) => app.id === "warning");
  const ports = apps.find((app) => app.id === "ports");
  const almanac = apps.find((app) => app.id === "almanac");
  const seatime = apps.find((app) => app.id === "seatime");
  const pomodoro = apps.find((app) => app.id === "pomodoro");

  if (!warning || !ports || !almanac || !seatime || !pomodoro) return null;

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
              Tools for navigational warnings, port information, celestial navigation and voyage records, alongside a few useful tools for work beyond the bridge.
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
                  Live applications
                </p>
              </div>
            </div>
          </div>

          <div data-enter-media>
            <ProductPreview
              name={warning.name}
              href={warning.href}
              previewHref={warning.previewHref}
              title="Live Helm.Warning NAVAREA map preview"
              loading="eager"
            />
          </div>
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
            Tools for navigational warnings, port information, celestial navigation and voyage records.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Choose an application to see what it does, what information it provides and where to use it.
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
            <div className="mt-7">
              <ProductPreview name={ports.name} href={ports.href} title="Live Helm.Ports world port directory preview" />
            </div>
          </article>

          <article className="min-w-0">
            <p className="eyebrow">{almanac.status} · {almanac.metadataPrimary}</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-foreground">
              {almanac.name}
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              {almanac.summary}
            </p>
            <a
              href={almanac.href}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Open Helm.Almanac
              <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" />
            </a>
            <ul className="mt-7 space-y-3 border-t border-border pt-5">
              {almanac.features.slice(0, 4).map((feature) => (
                <li
                  key={feature}
                  className="text-base leading-relaxed text-muted-foreground"
                >
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <ProductPreview
                name={almanac.name}
                href={almanac.href}
                title="Live Helm.Almanac nautical almanac and celestial navigation preview"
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
            <div className="mt-7">
              <ProductPreview name={seatime.name} href={seatime.href} title="Live Helm.Seatime sea-time and NRI tracker preview" />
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
            <div className="mt-7">
              <ProductPreview name={pomodoro.name} href={pomodoro.href} title="Live Helm.Pomodoro focus timer preview" />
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
                Start with a task worth fixing.
              </h2>
            </div>
          </div>
          <div className="reading-measure">
            <p className="text-base leading-relaxed text-foreground">
              Helmology started with a simple idea: when a task at sea can be made easier with a useful piece of software, build it and make it available to others.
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
              Other projects in the works.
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
