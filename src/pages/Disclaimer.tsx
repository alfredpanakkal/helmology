export function Disclaimer() {
  return (
    <>
      <section className="site-container grid gap-10 py-[var(--section-space)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <header>
          <p className="eyebrow">Operational limitations</p>
          <h1
            className="mt-4 max-w-[16ch] text-[length:var(--type-display)] font-medium leading-[1.04] tracking-[-0.045em] text-foreground"
            data-enter="1"
          >
            Maritime safety disclaimer
          </h1>
          <p
            className="reading-measure mt-6 text-[length:var(--type-lead)] leading-relaxed text-muted-foreground"
            data-enter="2"
          >
            This notice sets out the intended use, operational limits and
            liability terms for the Helmology applications.
          </p>
        </header>

        <div className="reading-measure self-center">
          <div className="border-l-2 border-accent-foreground pl-5 sm:pl-6">
            <p className="eyebrow">Official information first</p>
            <p className="mt-3 text-[length:var(--type-lead)] leading-relaxed text-foreground">
              Helmology’s apps support situational awareness; they do not
              replace official maritime safety information.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Warnings displayed by these apps may be incomplete, delayed or
              out of date. Always verify against official publications before
              making any operational decision.
            </p>
          </div>
        </div>
      </section>

      <section
        data-moment="letters-assemble"
        className="border-y border-border bg-secondary/50"
        aria-labelledby="official-heading"
      >
        <div className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">01 · Source of truth</p>
            <h2
              id="official-heading"
              className="mo-la__type mt-3 max-w-[12ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground"
            >
              Official notices first.
            </h2>
          </div>
          <div className="reading-measure">
            <p className="text-base leading-relaxed text-foreground">
              Under the International Convention for the Safety of Life at Sea
              (SOLAS) Chapter V, the master&rsquo;s obligation to consult official
              navigational warnings remains with official channels: Notices to
              Mariners, NAVTEX, SafetyNET, ECDIS updates and the relevant
              national hydrographic offices.
            </p>
          </div>
        </div>
      </section>

      <section
        className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16"
        aria-labelledby="use-heading"
      >
        <div>
          <p className="eyebrow">02 · Operational use</p>
          <h2
            id="use-heading"
            className="mt-3 max-w-[12ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground"
          >
            A supporting reference, not a replacement.
          </h2>
        </div>
        <div className="reading-measure">
          <p className="text-base leading-relaxed text-foreground">
            Helmology applications are supplementary tools for situational
            awareness. They are not a substitute for official publications,
            onboard procedures, navigational equipment or the professional
            judgement required for safe navigation.
          </p>
        </div>
      </section>

      <section
        className="border-t border-border"
        aria-labelledby="liability-heading"
      >
        <div className="site-container grid gap-8 py-[var(--section-space)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="eyebrow">03 · Warranty and liability</p>
            <h2
              id="liability-heading"
              className="mt-3 max-w-[12ch] text-[length:var(--type-h2)] font-medium leading-tight tracking-tight text-foreground"
            >
              Warranty and liability.
            </h2>
          </div>
          <div className="reading-measure">
            <p className="text-base leading-relaxed text-foreground">
              All data is provided &ldquo;as is&rdquo;, without warranty of any
              kind. The author accepts no liability for any loss, damage or
              injury arising from the use or misuse of these applications.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
