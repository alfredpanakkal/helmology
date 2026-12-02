import { Button } from "@/components/ui/button";
import { ArrowUpRight, TriangleAlert } from "lucide-react";
import { apps, seriesProjects } from "@/data/apps";

export function Home() {
  return (
    <>
      {/* Hero + app grid — same structure as the Helm.Ports hero */}
      <section className="relative border-b border-border bg-background">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-16">
          <div className="max-w-3xl">
            <p className="label-mono text-accent-foreground">Maritime-first software</p>
            <h1 className="mt-2 text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              The Helmology Series
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Tools for seafarers, built by a serving seafarer. The Helm series
              starts at the chart table, not the boardroom.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:mt-8 lg:grid-cols-2">
            {apps.map((app) => (
              <div
                key={app.id}
                className={
                  app.featured
                    ? "rounded-xl border border-accent-foreground/40 bg-card p-4 sm:p-6"
                    : "rounded-xl border border-border bg-card p-4 sm:p-6"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={
                      app.featured
                        ? "label-mono text-accent-foreground"
                        : "label-mono text-muted-foreground"
                    }
                  >
                    {app.homeLabel}
                  </p>
                  {app.featured && (
                    <TriangleAlert
                      className="h-4 w-4 text-muted-foreground"
                      aria-hidden
                    />
                  )}
                </div>
                <h2 className="mt-2 text-xl font-medium text-foreground sm:text-2xl">
                  {app.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {app.summary}
                </p>
                <p className="label-mono mt-3 text-muted-foreground">
                  {app.metadataPrimary}{" "}
                  <span className="text-muted-foreground/60">
                    · {app.metadataSecondary}
                  </span>
                </p>
                <Button asChild className="mt-4 cursor-pointer">
                  <a href={app.href} target="_blank" rel="noreferrer">
                    Open {app.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Route strip */}
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <p className="label-mono text-muted-foreground">For seafarers</p>
            <h2 className="mt-2 text-lg font-medium text-foreground">
              Go straight to the apps
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Warnings and port data, built to work on the weak connections you
              often have at sea.
            </p>
            <a
              href="/apps"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-foreground underline-offset-4 hover:underline"
            >
              Browse the apps
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <p className="label-mono text-muted-foreground">For recruiters</p>
            <h2 className="mt-2 text-lg font-medium text-foreground">
              Meet the developer
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Full-stack developer and serving Third Officer with a tanker
              background. Portfolio and LinkedIn on the About page.
            </p>
            <a
              href="/about"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-foreground underline-offset-4 hover:underline"
            >
              About the developer
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <p className="label-mono text-muted-foreground">Safety first</p>
            <h2 className="mt-2 text-lg font-medium text-foreground">
              Read the disclaimer
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              These tools support situational awareness. Official notices always
              take precedence — SOLAS Chapter V.
            </p>
            <a
              href="/disclaimer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-foreground underline-offset-4 hover:underline"
            >
              Full disclaimer
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
        <section className="mt-10 border-t border-border pt-6" aria-labelledby="series-projects-heading">
          <h2 id="series-projects-heading" className="text-base font-medium text-foreground">
            Also in the series
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {seriesProjects.map((project) => (
              <li key={project.id} className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3">
                <span className="text-sm font-medium text-foreground">{project.name}</span>
                <span className="label-mono shrink-0 text-muted-foreground">{project.status}</span>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </>
  );
}
