import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { apps, seriesProjects } from "@/data/apps";

export function Home() {
  const warning = apps[0];
  const ports = apps[1];

  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="site-container grid min-h-[calc(100svh-4rem)] items-center gap-10 py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.75fr)] lg:gap-16">
          <div className="max-w-3xl">
            <p className="eyebrow">Maritime software for seafarers</p>
            <h1 className="mt-6 max-w-[12ch] text-[length:var(--type-display)] font-medium leading-[1.04] tracking-[-0.045em] text-foreground">
              Practical tools for the work at sea.
            </h1>
            <p className="reading-measure mt-6 text-[length:var(--type-lead)] leading-relaxed text-muted-foreground">
              Navigational warnings and port information, brought into clear,
              usable tools built by a serving seafarer.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href={warning.href} target="_blank" rel="noreferrer">
                  Open Helm.Warning
                  <ArrowUpRight aria-hidden className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="/apps">Explore the apps</a>
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-border pt-6">
              <div>
                <p className="text-3xl font-medium tracking-tight text-foreground">
                  21
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  NAVAREA regions in Helm.Warning
                </p>
              </div>
              <div>
                <p className="text-3xl font-medium tracking-tight text-foreground">
                  2
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Live maritime tools
                </p>
              </div>
            </div>
          </div>

          <a
            href="/apps"
            className="group relative block overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            aria-label="Explore Helmology maritime software"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="eyebrow">The Helm series</span>
              <ArrowUpRight
                aria-hidden
                className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </div>
            <p className="mt-8 text-2xl font-medium leading-tight tracking-tight text-foreground sm:text-3xl">
              Built around the realities of a working watch.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Independent tools for the information seafarers need to find,
              check and use.
            </p>
            <div className="mt-10 flex items-center gap-3 border-t border-border pt-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <span className="text-sm font-semibold">H</span>
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">Helmology</p>
                <p className="text-xs text-muted-foreground">
                  Maritime-first software
                </p>
              </div>
            </div>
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
            Two tools. One maritime focus.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Open the live tools directly, or explore what each one is built to
            help you do.
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
          <article className="min-w-0">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow">{warning.status}</p>
              <span className="text-xs text-muted-foreground">
                {warning.metadataPrimary} · {warning.metadataSecondary}
              </span>
            </div>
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
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Open Helm.Warning
              <ArrowUpRight aria-hidden className="h-4 w-4" />
            </a>
            <div className="mt-7 overflow-hidden rounded-xl border border-border bg-card">
              <img
                src="https://navarea.helmology.com/og-preview.png"
                alt="Helm.Warning interactive NAVAREA warnings map preview"
                width="1200"
                height="630"
                loading="lazy"
                decoding="async"
                className="block aspect-[16/9] h-auto w-full object-cover"
              />
            </div>
          </article>

          <article className="min-w-0">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow">{ports.status}</p>
              <span className="text-xs text-muted-foreground">
                {ports.metadataPrimary} · {ports.metadataSecondary}
              </span>
            </div>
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
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Open Helm.Ports
              <ArrowUpRight aria-hidden className="h-4 w-4" />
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
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Why Helmology exists</p>
            <h2 className="mt-3 max-w-[12ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground">
              Built from experience at sea.
            </h2>
          </div>
          <div className="reading-measure">
            <p className="text-base leading-relaxed text-foreground">
              Helmology develops practical maritime software shaped by the
              everyday work of seafarers. The Helm series starts with real
              problems encountered on board: finding navigational warnings
              across separate sources and making port information easier to
              search and use.
            </p>
            <a
              href="/about"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              About the developer
              <ArrowUpRight aria-hidden className="h-4 w-4" />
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
