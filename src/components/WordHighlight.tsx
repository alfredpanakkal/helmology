import { useLayoutEffect, useRef, type ReactNode } from "react";

type WordHighlightProps = {
  children: ReactNode;
  className?: string;
};

export function WordHighlight({ children, className = "" }: WordHighlightProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;

    const update = () => {
      frame = null;
      if (reducedMotion.matches) {
        element.style.setProperty("--moment-progress", "100%");
        return;
      }

      const { top } = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const start = viewportHeight * 0.78;
      const end = viewportHeight * 0.3;
      const progress = Math.min(
        1,
        Math.max(0, (start - top) / (start - end)),
      );

      element.style.setProperty(
        "--moment-progress",
        `${(progress * 100).toFixed(1)}%`,
      );
    };

    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <p
      ref={ref}
      data-moment="word-highlight"
      className={`word-highlight ${className}`.trim()}
    >
      {children}
    </p>
  );
}
