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
  const accentStart = accent ? text.indexOf(accent) : -1;

  return (
    <div className={className}>
      <p data-moment="word-highlight" className="mo-wh__text">
        {accentStart < 0 ? (
          text
        ) : (
          <>
            {text.slice(0, accentStart)}
            <strong>{accent}</strong>
            {text.slice(accentStart + accent.length)}
          </>
        )}
      </p>
    </div>
  );
}
