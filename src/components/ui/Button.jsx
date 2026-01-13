export function Button({ leftIcon, children, className = "", ...props }) {
  return (
    <button className={`ui-btn ${className}`} {...props}>
      {leftIcon ? <span className="ui-btn__icon">{leftIcon}</span> : null}
      <span>{children}</span>
    </button>
  );
}
