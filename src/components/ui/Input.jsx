export function Input({ rightIcon, className = "", ...props }) {
  return (
    <div className={`ui-input ${className}`}>
      <input className="ui-input__field" {...props} />
      {rightIcon ? <span className="ui-input__icon">{rightIcon}</span> : null}
    </div>
  );
}
