// The Calendar filter rule: does an event match the chosen city, duration and category?
// Same rule as the old pages.js → calendar() → passes().

// filters = { city: "all" | "Hyderabad" | …, duration: "all" | "3h" | …, category: "all" | "in-city" | … }
export function matchesFilters(event, filters) {
  return (
    (filters.city === "all" || event.city === filters.city) &&
    (filters.duration === "all" || event.duration === filters.duration) &&
    (filters.category === "all" || event.category === filters.category)
  );
}
