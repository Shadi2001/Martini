export default function FilterBar({ options, selected, onChange }) {
  return (
    <div className="tabbar">
      {options.map(({ id, label }) => (
        <button key={id} type="button" className={selected === id ? 'active' : ''} aria-pressed={selected === id} onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}
