export function Pagination({
  page,
  pages,
  onChange,
  className = "",
  showLast = true,
}) {
  const canPrev = page > 1;
  const canNext = page < pages;

  const visible = [1, 2, 3, 4, 5].filter((p) => p <= pages);
  const last = pages;

  return (
    <div className={`ui-pg ${className}`}>
      <button
        className="ui-pg__nav"
        onClick={() => canPrev && onChange(page - 1)}
        disabled={!canPrev}
        aria-label="prev"
      >
        ‹
      </button>

      <div className="ui-pg__pages">
        {visible.map((p) => (
          <button
            key={p}
            className={`ui-pg__page ${p === page ? "is-active" : ""}`}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ))}

        {showLast && pages > 6 ? (
          <>
            <span className="ui-pg__dots">…</span>
            <button
              className={`ui-pg__page ${last === page ? "is-active" : ""}`}
              onClick={() => onChange(last)}
            >
              {last}
            </button>
          </>
        ) : null}
      </div>

      <button
        className="ui-pg__nav"
        onClick={() => canNext && onChange(page + 1)}
        disabled={!canNext}
        aria-label="next"
      >
        ›
      </button>
    </div>
  );
}
