import { Maximize2 } from "lucide-react";

interface ProductPreviewProps {
  name: string;
  href: string;
  previewHref?: string;
  title: string;
  loading?: "eager" | "lazy";
}

export function ProductPreview({
  name,
  href,
  previewHref,
  title,
  loading = "lazy",
}: ProductPreviewProps) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex min-h-14 items-center justify-between gap-3 border-b border-border px-4 py-2">
        <p className="min-w-0 truncate text-sm font-medium text-foreground">
          {name} <span className="font-normal text-muted-foreground">· Live preview</span>
        </p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open full ${name} application in a new tab`}
          title={`Open full ${name} application in a new tab`}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Maximize2 aria-hidden className="h-4 w-4" />
        </a>
      </div>
      <iframe
        src={previewHref ?? href}
        title={title}
        loading={loading}
        sandbox="allow-scripts allow-same-origin allow-forms"
        referrerPolicy="strict-origin-when-cross-origin"
        className="block h-[22rem] w-full min-w-0 border-0 bg-background sm:h-[27rem]"
      />
    </div>
  );
}
