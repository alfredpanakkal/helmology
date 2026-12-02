import { ArrowUpRight } from "lucide-react";
import { apps, seriesProjects } from "@/data/apps";

export function Apps() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          The apps
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Explore the Helm series. Live links are shown only for publicly
          accessible deployments that have been verified.
        </p>
      </header>

      <section className="mt-10" aria-labelledby="available-apps-heading">
        <h2
          id="available-apps-heading"
          className="text-lg font-medium text-foreground"
        >
          Available now
        </h2>

        <div className="mt-4 border-t border-border">
          {apps.map((app) => (
            <article
              key={app.id}
              className="grid gap-6 border-b border-border py-7 sm:py-9 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10"
              aria-labelledby={`app-${app.id}-heading`}
            >
              <div className="flex flex-col items-start">
                <p className="label-mono text-accent-foreground">
                  {app.status}
                </p>
                <h3
                  id={`app-${app.id}-heading`}
                  className="mt-2 text-2xl font-medium tracking-tight text-foreground sm:text-3xl"
                >
                  {app.name}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {app.summary}
                </p>
                <a
                  href={app.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 border-b border-accent-foreground/40 text-sm font-medium text-accent-foreground transition-colors hover:border-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  Open {app.name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>

              <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
                <div>
                  <p className="label-mono text-muted-foreground">
                    The problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                    {app.problem}
                  </p>
                </div>

                <div>
                  <p className="label-mono text-muted-foreground">
                    What it does
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-foreground/85 marker:text-accent-foreground">
                    {app.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-2">
                  <p className="label-mono text-muted-foreground">
                    Built with
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {app.stack}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="mt-10 border-t border-border pt-6"
        aria-labelledby="series-heading"
      >
        <h2
          id="series-heading"
          className="text-base font-medium text-foreground"
        >
          In development
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {seriesProjects.map((project) => (
            <li
              key={project.id}
              className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3"
            >
              <span className="text-sm font-medium text-foreground">
                {project.name}
              </span>
              <span className="label-mono shrink-0 text-muted-foreground">
                {project.status}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
