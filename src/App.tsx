/**
 * Helmology — the Helm series hub.
 * Shared navigation, theme controls and page shell.
 */

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeProvider, useTheme } from "@/components/theme-provider";
import {
  Info,
  Menu,
  Sun,
  Moon,
  ArrowUpRight,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { InfoSheet } from "@/components/InfoSheet";
import { Home } from "@/pages/Home";
import { Apps } from "@/pages/Apps";
import { About } from "@/pages/About";
import { Disclaimer } from "@/pages/Disclaimer";

type Page = "home" | "apps" | "about" | "disclaimer";

const NAV: { page: Page; label: string; href: string }[] = [
  { page: "home", label: "Home", href: "/" },
  { page: "apps", label: "Apps", href: "/apps" },
  { page: "about", label: "About", href: "/about" },
  { page: "disclaimer", label: "Disclaimer", href: "/disclaimer" },
];

const PAGE_META: Record<Page, { title: string; description: string; url: string }> = {
  home: {
    title: "Helmology — Maritime Software for Seafarers",
    description:
      "Maritime software for seafarers: a live NAVAREA warning map and a searchable world port directory, built by a serving Third Officer.",
    url: "https://helmology.com/",
  },
  apps: {
    title: "Maritime Apps — Helmology",
    description:
      "Explore Helm.Warning for NAVAREA navigational warnings and Helm.Ports for searchable NGA World Port Index information.",
    url: "https://helmology.com/apps",
  },
  about: {
    title: "About — Helmology",
    description:
      "Meet the seafarer and full-stack developer behind Helmology and the maritime problems that led to the Helm series.",
    url: "https://helmology.com/about",
  },
  disclaimer: {
    title: "Maritime Safety Disclaimer — Helmology",
    description:
      "Read the intended use, official-source requirements and liability terms for Helmology's maritime applications.",
    url: "https://helmology.com/disclaimer",
  },
};

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      className="relative h-11 w-11"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`}
    >
      <Sun aria-hidden className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0 text-muted-foreground" />
      <Moon aria-hidden className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100 text-accent-foreground" />
    </Button>
  );
}

function BrandMark() {
  return (
    <a
      href="/"
      className="flex min-h-11 shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      aria-label="Helmology home"
    >
      <svg
        className="block h-6 w-6 shrink-0 text-foreground"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="2.4" />
        <path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" />
      </svg>
      <span className="label-mono text-foreground">HELMOLOGY</span>
    </a>
  );
}

function Shell({ page }: { page: Page }) {
  const [infoOpen, setInfoOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const desktopInfoTriggerRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const infoReturnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const metadata = PAGE_META[page];
    document.title = metadata.title;

    const setMetaContent = (selector: string, content: string) => {
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", content);
    };

    setMetaContent('meta[name="description"]', metadata.description);
    setMetaContent('meta[property="og:title"]', metadata.title);
    setMetaContent('meta[property="og:description"]', metadata.description);
    setMetaContent('meta[property="og:url"]', metadata.url);
    setMetaContent('meta[name="twitter:title"]', metadata.title);
    setMetaContent('meta[name="twitter:description"]', metadata.description);
    document
      .querySelector<HTMLLinkElement>('link[rel="canonical"]')
      ?.setAttribute("href", metadata.url);
  }, [page]);

  const navigationLinks = (mobile = false) =>
    NAV.map(({ page: key, label, href }) => (
      <a
        key={key}
        href={href}
        aria-current={page === key ? "page" : undefined}
        onClick={() => mobile && setMobileMenuOpen(false)}
        className={
          mobile
            ? [
                "nav-link flex min-h-14 items-center justify-between border-b border-border px-1 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                page === key
                  ? "font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")
            : [
                "nav-link inline-flex min-h-11 items-center px-3 text-[0.9375rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                page === key
                  ? "font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")
        }
      >
        {label}
        {mobile && page === key && (
          <span className="eyebrow text-accent-foreground">Current page</span>
        )}
      </a>
    ));

  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-accent">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Skip to main content
      </a>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background">
        <div className="site-container flex h-16 items-center justify-between gap-4">
          <BrandMark />

          <div className="hidden items-center gap-2 lg:flex">
            <nav className="mr-1 flex items-center gap-1" aria-label="Main navigation">
              {navigationLinks()}
            </nav>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11"
              ref={desktopInfoTriggerRef}
              onClick={() => {
                infoReturnFocusRef.current = desktopInfoTriggerRef.current;
                setInfoOpen(true);
              }}
              aria-label="About, credits and theme"
              aria-haspopup="dialog"
              aria-expanded={infoOpen}
            >
              <Info className="h-4 w-4" aria-hidden />
            </Button>
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11"
              ref={mobileMenuTriggerRef}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-haspopup="dialog"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </div>
      </header>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent
          side="right"
          className="w-full max-w-none gap-0 overflow-y-auto p-0 sm:max-w-md"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (!infoOpen) mobileMenuTriggerRef.current?.focus();
          }}
        >
          <SheetHeader className="border-b border-border px-6 py-6">
            <SheetTitle className="text-lg">Navigation</SheetTitle>
          </SheetHeader>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-col px-6 py-4"
          >
            {navigationLinks(true)}
          </nav>

          <div className="mt-auto border-t border-border px-6 py-6">
            <Button
              variant="outline"
              className="h-11 w-full justify-start"
              aria-haspopup="dialog"
              aria-expanded={infoOpen}
              onClick={() => {
                infoReturnFocusRef.current = mobileMenuTriggerRef.current;
                setMobileMenuOpen(false);
                setInfoOpen(true);
              }}
            >
              <Info className="h-4 w-4" aria-hidden />
              About, credits and theme
              <ArrowUpRight className="ml-auto h-4 w-4" aria-hidden data-arrow />
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <main id="main-content" tabIndex={-1} className="flex-1 pt-16">
        {page === "home" && <Home />}
        {page === "apps" && <Apps />}
        {page === "about" && <About />}
        {page === "disclaimer" && <Disclaimer />}
      </main>

      <footer className="mt-auto border-t border-border bg-card">
        <div className="site-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Situational awareness only — always consult official notices.
          </p>
          <a
            href="/disclaimer"
            className="inline-flex min-h-11 items-center font-medium text-accent-foreground underline underline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Full disclaimer
          </a>
        </div>
      </footer>

      <InfoSheet
        open={infoOpen}
        onOpenChange={setInfoOpen}
        returnFocus={() => {
          const target = infoReturnFocusRef.current;
          if (target?.isConnected && target.getClientRects().length > 0) {
            target.focus();
          } else if (desktopInfoTriggerRef.current?.getClientRects().length) {
            desktopInfoTriggerRef.current.focus();
          } else {
            mobileMenuTriggerRef.current?.focus();
          }
        }}
      />
    </div>
  );
}

export default function App({ page }: { page: Page }) {
  return (
    <ThemeProvider defaultTheme="system" storageKey="helmology-theme">
      <Shell page={page} />
    </ThemeProvider>
  );
}
