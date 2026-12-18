import type { ReactNode } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useTheme } from "@/components/theme-provider";
import { Sun, Moon, Monitor, Ship, Globe, Linkedin } from "lucide-react";

const THEME_OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="grid grid-cols-3 gap-2" role="group" aria-label="Color theme">
      {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={theme === value}
          onClick={() => setTheme(value)}
          className={[
            "flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            theme === value
              ? "border-accent-foreground bg-accent-foreground/10 font-medium text-accent-foreground"
              : "border-input bg-card text-muted-foreground hover:text-foreground hover:border-accent-foreground/60",
          ].join(" ")}
        >
          <Icon className="h-4 w-4" aria-hidden />
          {label}
        </button>
      ))}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h3 className="eyebrow">
        {title}
      </h3>
      {children}
    </section>
  );
}

export function InfoSheet({
  open,
  onOpenChange,
  returnFocus,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocus: () => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto sm:max-w-md"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocus();
        }}
      >
        <SheetHeader>
          <SheetTitle>About Helmology</SheetTitle>
        </SheetHeader>
        <div className="space-y-6 px-4 pb-8">
          <Section title="Theme">
            <ThemeSwitcher />
            <p className="text-sm text-muted-foreground">
              Light, dark or follow your device setting.
            </p>
          </Section>

          <Section title="About">
            <p className="text-base leading-relaxed text-muted-foreground">
              Helmology is a collection of independent software projects. Helm.Warning
              maps NAVAREA warnings, Helm.Ports makes the NGA World Port Index
              searchable, Helm.Almanac supports celestial-navigation work,
              Helm.Tools provides bridge calculators, Helm.Seatime tracks voyage
              records and day counts, and Helm.Pomodoro provides a focus timer.
            </p>
          </Section>

          <Section title="Author">
            <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-foreground/10 text-accent-foreground">
                <Ship className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="text-base font-medium text-foreground">Alfred Panakkal Jose</p>
                <p className="text-sm text-muted-foreground">
                  Third Officer on ocean-going tankers &middot; Full-Stack Developer
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://alfred-panakkal.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-input bg-card px-3 text-sm text-muted-foreground transition-colors hover:border-accent-foreground/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Globe className="h-4 w-4" aria-hidden />
                Portfolio
              </a>
              <a
                href="https://www.linkedin.com/in/alfredpanakkal/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-muted-foreground transition-colors hover:border-accent-foreground/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Linkedin className="h-4 w-4" aria-hidden />
                LinkedIn
              </a>
            </div>
          </Section>

          <p className="border-t border-border pt-4 text-sm text-muted-foreground">
            Situational awareness only — always consult official notices.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
