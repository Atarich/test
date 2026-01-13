function SortArrow({ active, dir }) {
  const rot = active && dir === "desc" ? "180deg" : "0deg";
  return (
    <span
      className={`ui-sort ${active ? "is-active" : ""}`}
      style={{ transform: `rotate(${rot})` }}
      aria-hidden="true"
    >
      ↓
    </span>
  );
}

export function Table({ columns, rows, renderRow }) {
  return (
    <div className="ui-table">
      <div className="ui-table__head">
        {columns.map((c) => {
          const clickable = !!c.onSort;
          return (
            <button
              key={c.key}
              type="button"
              className={`ui-th ${clickable ? "is-clickable" : ""}`}
              style={{ width: c.width }}
              onClick={c.onSort}
            >
              {c.sort ? (
                <SortArrow active={c.sort.active} dir={c.sort.dir} />
              ) : null}
              <span className="ui-th__label">{c.title}</span>
            </button>
          );
        })}
      </div>

      <div className="ui-table__body">
        {rows.map((r) => (
          <div key={r.id} className="ui-tr">
            {renderRow(r)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Td({ width, children, align = "left" }) {
  return (
    <div className="ui-td" style={{ width, textAlign: align }}>
      <div className="ui-td__content">{children}</div>
    </div>
  );
}
