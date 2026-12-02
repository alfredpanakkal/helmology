import { useLayoutEffect, useRef } from "react";

type WordHighlightProps = {
  text: string;
  accent?: string;
  className?: string;
};

export function WordHighlight({
  text,
  accent = "",
  className = "",
}: WordHighlightProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const tokens = text.split(/(\s+)/).filter(Boolean);
  const accentWords = new Set(
    accent
      .toLowerCase()
      .split(/\s+/)
      .map((word) => word.replace(/[.,:;!?]/g, "")),
  );
  let wordIndex = 0;

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const words = Array.from(
      element.querySelectorAll<HTMLElement>("[data-word-index]"),
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;

    const update = () => {
      frame = null;
      const viewportHeight = window.innerHeight || 1;
      const { top } = element.getBoundingClientRect();
      const start = viewportHeight * 0.78;
      const end = viewportHeight * 0.3;
      const progress = reducedMotion.matches
        ? 1
        : 0.5 + 0.5 * Math.min(1, Math.max(0, (start - top) / (start - end)));
      const litCount = Math.ceil(progress * words.length);

      words.forEach((word, index) => {
        word.classList.toggle("is-lit", index < litCount);
      });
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
  }, [accent, text]);

  return (
    <p
      ref={ref}
      data-moment="word-highlight"
      className={`word-highlight ${className}`.trim()}
    >
      {tokens.map((token, index) => {
        if (/^\s+$/.test(token)) return token;

        const currentWordIndex = wordIndex++;
        const normalized = token.toLowerCase().replace(/[.,:;!?]/g, "");
        const isAccent = accentWords.has(normalized);

        return (
          <span
            key={index}
            data-word-index={currentWordIndex}
            className={[
              "word-highlight__word is-lit",
              isAccent && "word-highlight__word--accent",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {token}
          </span>
        );
      })}
    </p>
  );
}
