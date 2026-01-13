export function IconButton({ children, className = "", ...props }) {
  return (
    <button className={`ui-ibtn ${className}`} {...props}>
      {children}
    </button>
  );
}
