// FilterBar: the sticky bar with category buttons and the duration / age drop-downs.
// It only shows the choices; ProgramsPage keeps the chosen filters and hands them down.
// Old programs.html lines 28–43. The category buttons and duration options are built from programs.json
// (each category's / duration's "short" text), so a new category shows up here by itself.
// Example: <FilterBar content={content.filters} catalogue={catalogue} filters={filters} onChange={(changes) => …} />
//   onChange gets only what changed, e.g. { category: "travel" } or { age: "kids" }
export default function FilterBar({ content, catalogue, filters, onChange }) {
  const categoryButtons = [
    { value: "all", label: content.allCategories },
    ...Object.entries(catalogue.categories).map(([key, category]) => ({ value: key, label: category.short })),
  ];
  const durationOptions = [
    { value: "all", label: content.anyDuration },
    ...Object.entries(catalogue.durations).map(([key, duration]) => ({ value: key, label: duration.short })),
  ];

  return (
    <div className="wrap filters-wrap">
      <div className="filters" role="group" aria-label={content.label}>
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          {categoryButtons.map((button) => (
            <button
              key={button.value}
              className="fbtn"
              aria-pressed={filters.category === button.value}
              onClick={() => onChange({ category: button.value })}
            >
              {button.label}
            </button>
          ))}
        </div>

        <label className="sr-only" htmlFor="fDur">{content.durationLabel}</label>
        <select id="fDur" value={filters.duration} onChange={(event) => onChange({ duration: event.target.value })}>
          {durationOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>

        <label className="sr-only" htmlFor="fAge">{content.ageLabel}</label>
        <select id="fAge" value={filters.age} onChange={(event) => onChange({ age: event.target.value })}>
          {content.ages.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>
    </div>
  );
}
