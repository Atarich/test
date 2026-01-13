import { useEffect, useMemo, useRef } from "react";

export function Select({
  value,
  options,
  open,
  onOpenChange,
  onChange,
  className = "",
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    function onDoc(e) {
      if (!open) return;
      const el = rootRef.current;
      if (el && !el.contains(e.target)) onOpenChange(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open, onOpenChange]);

  const selected = useMemo(() => value ?? options?.[0], [value, options]);

  return (
    <div
      ref={rootRef}
      className={`ui-select ${className} ${open ? "is-open" : ""}`}
    >
      <button
        type="button"
        className="ui-select__btn"
        onClick={() => onOpenChange(!open)}
      >
        <span className="ui-select__text">{selected}</span>
        <span className="ui-select__chev" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 10l5 5 5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {open ? (
        <div className="ui-select__menu" role="listbox">
          {options.map((opt) => {
            const active = opt === selected;
            return (
              <button
                key={opt}
                type="button"
                className={`ui-select__item ${active ? "is-active" : ""}`}
                onClick={() => {
                  onChange(opt);
                  onOpenChange(false);
                }}
              >
                <span className="ui-select__check" aria-hidden="true">
                  {active ? "✓" : ""}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
