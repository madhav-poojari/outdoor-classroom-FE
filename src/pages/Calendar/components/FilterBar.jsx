// FilterBar: the sticky bar with the City, Duration and Category drop-downs.
// It only shows the choices; CalendarPage keeps the chosen filters and hands them down.
// Old calendar.html lines 13–19. Cities come from the events themselves (a new city shows up by itself);
// durations and categories come from programs.json.
// Example: <FilterBar content={content.filters} cities={["Hampi", "Hyderabad"]} catalogue={catalogue}
//                     filters={filters} onChange={(changes) => …} />
//   onChange gets only what changed, e.g. { city: "Hampi" } or { category: "travel" }
export default function FilterBar({ content, cities, catalogue, filters, onChange }) {
  const cityOptions = [
    { value: "all", label: content.allCities },
    ...cities.map((city) => ({ value: city, label: city })),
  ];
  const durationOptions = [
    { value: "all", label: content.anyDuration },
    ...Object.entries(catalogue.durations).map(([key, duration]) => ({ value: key, label: duration.short })),
  ];
  const categoryOptions = [
    { value: "all", label: content.allCategories },
    ...Object.entries(catalogue.categories).map(([key, category]) => ({ value: key, label: category.label })),
  ];

  return (
    <div className="filters" role="group" aria-label={content.label}>
      <FilterSelect id="fCity" label={content.cityLabel} options={cityOptions}
        value={filters.city} onChange={(city) => onChange({ city })} />
      <FilterSelect id="fDur" label={content.durationLabel} options={durationOptions}
        value={filters.duration} onChange={(duration) => onChange({ duration })} />
      <FilterSelect id="fCat" label={content.categoryLabel} options={categoryOptions}
        value={filters.category} onChange={(category) => onChange({ category })} />
    </div>
  );
}

// One drop-down with its label (the label is only read out by screen readers).
function FilterSelect({ id, label, options, value, onChange }) {
  return (
    <>
      <label className="sr-only" htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </>
  );
}
