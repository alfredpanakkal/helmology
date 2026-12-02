export function Disclaimer() {
  return (
    <section className="site-container grid gap-10 py-[var(--section-space)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      <header>
        <p className="eyebrow">Operational limitations</p>
        <h1 className="mt-4 max-w-[16ch] text-[length:var(--type-display)] font-medium leading-[1.04] tracking-[-0.045em] text-foreground" data-enter="1">
          Maritime safety disclaimer
        </h1>
        <p className="reading-measure mt-6 text-[length:var(--type-lead)] leading-relaxed text-muted-foreground"
          data-enter="2">
          This notice sets out the intended use, operational limits and liability terms for the Helmology applications.
        </p>
      </header>

      <div className="reading-measure space-y-8">
        <section data-moment="letters-assemble">
          <h2 className="mo-la__type">Official notices first</h2>
          <p className="mo-la__sub">
            Helmology’s apps support situational awareness; they do not replace
            official maritime safety information.
          </p>
        </section>

        <section className="border-t border-border pt-6">
          <h2 className="eyebrow">Official information and responsibility</h2>
          <p className="mt-3 text-base leading-relaxed text-foreground">
            Under the International Convention for the Safety of Life at Sea
            (SOLAS) Chapter V, the master&rsquo;s obligation to consult official
            navigational warnings remains with official channels: Notices to
            Mariners, NAVTEX, SafetyNET, ECDIS updates and the relevant national
            hydrographic offices.
          </p>
          <p className="mt-5 border-l-2 border-accent-foreground pl-4 text-[length:var(--type-lead)] leading-relaxed text-foreground">
            Warnings displayed by these apps may be incomplete, delayed or out
            of date. Always verify against official publications before making
            any operational decision.
          </p>
        </section>

        <section className="border-t border-border pt-6">
          <h2 className="eyebrow">Warranty and liability</h2>
          <p className="mt-3 text-base leading-relaxed text-foreground">
            All data is provided &ldquo;as is&rdquo;, without warranty of any
            kind. The author accepts no liability for any loss, damage or injury
            arising from the use or misuse of these applications.
          </p>
        </section>
      </div>
    </section>
  );
}
