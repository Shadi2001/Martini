export default function MobileMenu({ open, onToggle, navigationId }) {
  return (
    <button
      type="button"
      className="hamb"
      onClick={onToggle}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      aria-controls={navigationId}
    >
      {open ? '×' : '☰'}
    </button>
  );
}
