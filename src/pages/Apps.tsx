import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import type { HelmApp } from "@/data/apps";
import { apps, seriesNames } from "@/data/apps";

function AppDetail({ app }: { app: HelmApp }) {
  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">
          {app.name}
        </h2>
        <span className="label-mono rounded-full border border-accent-foreground/40 px-2.5 py-1 text-accent-foreground">
          {app.status}
        </span>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <p className="label-mono text-muted-foreground">The problem</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {app.problem}
          </p>
        </div>
        <div>
          <p className="label-mono text-muted-foreground">What it does</p>
          <ul className="mt-1.5 space-y-1.5">
            {app.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-foreground"
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-mono text-muted-foreground">Stack</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {app.stack}
          </p>
        </div>
        <Button asChild className="cursor-pointer">
          <a href={app.href} target="_blank" rel="noreferrer">
            Open {app.name}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </Button>
      </div>
    </section>
  );
}

export function Apps() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          The apps
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Each Helm app solves a problem the author met on watch. Live links
          point to the deployed apps.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {apps.map((app) => (
          <AppDetail key={app.id} app={app} />
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-6">
        <p className="label-mono text-muted-foreground">In the series</p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {seriesNames.join(", ")} are part of the Helm series. They will be
          linked here as each goes live.
        </p>
      </div>
    </section>
  );
}
