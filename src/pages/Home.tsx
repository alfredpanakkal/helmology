import { Button } from "@/components/ui/button";
import { ArrowUpRight, Anchor, Calculator, Compass, Ship, Star, Timer } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { apps, seriesProjects } from "@/data/apps";

const productIcons: Record<string, LucideIcon> = {
  warning: Compass,
  ports: Anchor,
  almanac: Star,
  seatime: Ship,
  pomodoro: Timer,
  tools: Calculator,
};

export function Home() {
  const featured = apps.find((app) => app.id === "warning");
  if (!featured) return null;

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-border bg-background">
        <div aria-hidden className="pointer-events-none absolute inset-0 hero-grid" />
        <div className="site-container relative z-10 grid min-h-[min(760px,calc(100svh_-_4rem))] items-center gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.82fr)] lg:gap-16">
          <div className="max-w-3xl">
            <p className="eyebrow" data-enter="1">Independent tools · The Helm series</p>
            <h1 className="mt-6 max-w-[15ch] text-[length:var(--type-display)] font-medium leading-[1.04] tracking-[-0.045em] text-foreground" data-enter="2">
              Practical software for life at sea.
            </h1>
            <p className="reading-measure mt-6 text-[length:var(--type-lead)] leading-relaxed text-muted-foreground" data-enter="3">
              A growing collection of tools for navigation, port research, celestial work, bridge calculations and keeping voyage records. Built around the tasks seafarers handle every day.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3" data-enter="4">
              <Button asChild><a href="#products">Explore the applications <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" /></a></Button>
              <Button asChild variant="outline"><a href="/about">About Helmology</a></Button>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-border pt-6" data-enter="5">
              <div><p className="text-3xl font-medium tracking-tight text-foreground">21</p><p className="mt-1 text-sm text-muted-foreground">NAVAREA regions covered</p></div>
              <div><p className="text-3xl font-medium tracking-tight text-foreground">{apps.length}</p><p className="mt-1 text-sm text-muted-foreground">Live applications</p></div>
              <div><p className="text-3xl font-medium tracking-tight text-foreground">One</p><p className="mt-1 text-sm text-muted-foreground">Independent product series</p></div>
            </div>
          </div>
          <div data-enter-media>
            <a href={featured.href} target="_blank" rel="noreferrer" aria-label="Open Helm.Warning application" className="group block overflow-hidden rounded-xl border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
              <img
                src={featured.screenshot}
                alt={featured.screenshotAlt}
                width="746"
                height="1346"
                fetchPriority="high"
                decoding="async"
                className="mx-auto block max-h-[34rem] w-full object-contain object-top"
              />
            </a>
            <div className="mt-4 flex items-center justify-between gap-4 text-sm">
              <div><p className="font-medium text-foreground">{featured.name}</p><p className="text-muted-foreground">Featured application · Mobile view</p></div>
              <a href={featured.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Open app <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="site-container scroll-mt-20 py-[var(--section-space)]" aria-labelledby="products-heading">
        <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">The applications</p>
            <h2 id="products-heading" className="mt-3 text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground">One place for the tools you need.</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">Explore the applications from their mobile interfaces. Each solves a specific task and opens as a separate app.</p>
          </div>
          <a href="/apps" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">View application details <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" /></a>
        </header>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {apps.map((app) => {
            const Icon = productIcons[app.id] ?? Compass;
            return (
              <article key={app.id} className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-ring/50">
                {app.screenshot ? (
                  <div className="flex justify-center overflow-hidden border-b border-border bg-background px-3 pt-3">
                    <img
                      src={app.screenshot}
                      alt={app.screenshotAlt ?? `${app.name} mobile application screenshot.`}
                      width="746"
                      height="1346"
                      loading="lazy"
                      decoding="async"
                      className="block max-h-[32rem] w-full object-contain object-top"
                    />
                  </div>
                ) : (
                  <div className="flex min-h-48 items-center justify-center border-b border-border bg-secondary/40">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card text-accent-foreground">
                      <Icon aria-hidden className="h-8 w-8" />
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="eyebrow">{app.metadataPrimary}</p>
                    <span className="eyebrow rounded-full border border-border px-3 py-1">{app.status}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-medium tracking-tight text-foreground">{app.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{app.summary}</p>
                  <a href={app.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 border-t border-border pt-4 text-sm font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" aria-label={`Open ${app.name}`}>Open application <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" /></a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div><p className="eyebrow">Why Helmology exists</p><h2 data-moment="liquid-type" className="mo-lt__type mt-3 max-w-[12ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground">Start with a task worth fixing.</h2></div>
          <div className="reading-measure">
            <p className="text-base leading-relaxed text-foreground">Helmology started with a simple idea: when a task at sea can be made easier with useful software, build it and make it available to others.</p>
            <a href="/about" className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">About the developer <ArrowUpRight aria-hidden data-arrow className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <section className="site-container py-[var(--section-space)]">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div><p className="eyebrow">In development</p><h2 className="mt-3 max-w-[12ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground">More tools are taking shape.</h2><p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">These projects are not launched yet. Public links will be added when they are ready.</p></div>
          <ul className="divide-y divide-border border-y border-border">
            {seriesProjects.map((project) => <li key={project.id} className="flex min-h-14 items-center justify-between gap-4 py-4"><span className="text-base font-medium text-foreground">{project.name}</span><span className="eyebrow shrink-0">{project.status}</span></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
