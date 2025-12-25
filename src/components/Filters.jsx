export default function Filters({ current, onChange }) {
  const options = [
    { value: 'all', label: 'Все' },
    { value: 'today', label: 'Сегодня' },
    { value: 'tomorrow', label: 'Завтра' }
  ];

  return (
    <div className="filters">
      {options.map(opt => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`filter-btn ${current === opt.value ? 'active' : ''}`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}