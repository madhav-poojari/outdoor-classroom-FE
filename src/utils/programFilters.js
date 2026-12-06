// Filters for the Experiences page: which programs a visitor sees for the chosen category, duration and age.
// Same rules as the old pages.js, so the results don't change.

// filters = { category: "all" | "in-city" | …, duration: "all" | "3h" | …, age: "all" | "kids" | "up-to-12" | "adults" }
export function matchesFilters(program, filters) {
  return (
    (filters.category === "all" || program.category === filters.category) &&
    (filters.duration === "all" || program.duration === filters.duration) &&
    matchesAge(program.age, filters.age)
  );
}

// "age" is free text from programs.json, e.g. "5+", "12+", "All ages", "Educators", "Kids 5+ with a parent".
//   kids   → starts at 8 or younger        up-to-12 → starts at 12 or younger
//   adults → everything with a number, plus "Educators" and "All ages"
export function matchesAge(age, wanted) {
  if (wanted === "all") return true;
  const minimumAge = parseInt(age, 10);
  if (isNaN(minimumAge)) {
    return wanted === "adults" ? /educator|all/i.test(age) : /all|kids/i.test(age);
  }
  if (wanted === "kids") return minimumAge <= 8;
  if (wanted === "up-to-12") return minimumAge <= 12;
  return true;
}

// How a folder's cards fill the grid: a column count the cards fill evenly. When exactly one
// slot would be left over, the first card becomes a wide "featured" card so no row is half empty.
// Example: 7 cards → 4 columns, first card featured (2 + 6 = 8 slots).
export function gridLayout(cardCount) {
  const columns = cardCount <= 4 ? cardCount : cardCount % 3 === 0 || cardCount === 5 ? 3 : 4;
  const featureFirst = cardCount > 4 && (cardCount + 1) % columns === 0;
  return { columns, featureFirst };
}
