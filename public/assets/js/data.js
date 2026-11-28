/* =====================================================================
   OUTDOOR CLASSROOM — SITE DATA
   ---------------------------------------------------------------------
   PROGRAMS  : the catalogue (Programs page + program detail pages).
   EVENTS    : dated runs of a program (Calendar, Home "Up next", event pages).

   HOW THE CLIENT EDITS THE CALENDAR
   1. Make a Google Sheet with the columns in /data/events-template.csv
   2. File → Share → Publish to web → choose the sheet → "CSV" → Publish
   3. Paste that link into SHEET_CSV_URL below.
   From then on the Calendar, Home page and event pages read the sheet.
   If the link is empty or the sheet can't load, SAMPLE_EVENTS are used.

   NOTE: all dates, prices and seat counts below are PLACEHOLDERS.
   ===================================================================== */

const SHEET_CSV_URL = "";

const img = (id, w = 900, h = 600) =>
  `assets/img/${id}.jpg`;

const PHOTO = {
  hills: "1678070803357-162cfc1d63bd",
  climb: "1646082194696-96774d6e9fe9",
  climbWall: "1520156557489-31c63271fcd4",
  mud: "1644237776248-f73f2cbaa29c",
  hikeHill: "1704610077766-7a5e0535638c",
  hikeGroup: "1606262482703-496941e54337",
  hikeTrail: "1722410141874-5494d14deeca",
  campfire: "1699811250840-ccdc93e869f0",
  campfireNight: "1661758211116-388aae0197f0",
  starsTent: "1580567793243-31ea45a9d654",
  starsMan: "1646929589933-04399d5547b9",
  telescope: "1548124771-9f2040b66df8",
  hampi: "1722934804353-0d9f6a55ab5e",
  hampiArch: "1773680690692-8e94e1794f9f",
  hampiTemple: "1616606484004-5ef3cc46e39d",
  badami: "1591885587747-bee871855d92",
  badamiRock: "1677009673772-725d5907e412",
  meghBridge: "1593813738953-fb3c93e0769d",
  meghFalls: "1686472886489-1d2d7e08ff9c",
  meghRiver: "1625654325562-762dcec9e6f2",
  himalaya: "1718429205172-0d91b73ab23c",
  himalayaSnow: "1587377758203-07b1d983923d",
  himalayaDonkey: "1519719498756-2f0d81cdf13b",
  himalayaMeadow: "1572109801525-0bb0272e8579",
  forest: "1599220144359-d4b723bd476d",
  forestMtn: "1686890363911-635fb164ab96",
  deer: "1590514526581-bf7feaee0217",
  bird: "1533149335914-0a955b468338",
  farmSheep: "1625923780302-53edca7b85f5",
  farmBoy: "1542654504-7327da72fe68",
  bug: "1581859680431-a4f07bcd9084",
  butterfly: "1730014393053-f5754fb19df5",
  kidsDrawing: "1755187438561-6173c32edc0f",
  parentChild: "1539920951450-2b2d59cff66d",
  parentShoulders: "1517554558809-9b4971b38f39",
  bootsPath: "1491295314828-fb03946d9b52",
  sahyadri: "1774539570465-8c389151758a",
  sahyadriRoad: "1791217929551-4e6addc06818",
  teacher: "1565792894736-eeced66760d7",
};

/* category → colour used across the site */
const CATEGORIES = {
  "in-city":   { label: "In-city Experiences",  color: "green",  blurb: "Three-hour adventures, right where you live." },
  "overnight": { label: "Overnight Escapes",    color: "purple", blurb: "1–3 nights of campfires, stars and stories." },
  "travel":    { label: "Travel Immersions",    color: "blue",   blurb: "4–12 day journeys across India’s landscapes and cultures." },
  "himalayan": { label: "Himalayan Experiences", color: "orange", blurb: "Thin air, big skies, slower days." },
  "flagship":  { label: "Flagship Programs",    color: "pink",   blurb: "Our signature programs for families and educators." },
};

const DURATIONS = {
  "3h":        "3 hours",
  "day":       "Day outing (8–10 hrs)",
  "overnight": "Overnight (1–3 nights)",
  "multiday":  "Multi-day (4–12 days)",
};

/* Quirky names are SUGGESTIONS — the client can rename freely. */
const PROGRAMS = [
  // ---------- In-city ----------
  { slug: "leaf-peepers", name: "Leaf Peepers", real: "Nature Walk", category: "in-city", duration: "3h", age: "5+",
    image: PHOTO.hikeHill, sticker: "nature-kid",
    essence: "Slow down long enough and a park becomes a jungle. We walk, crouch, sniff and listen our way through a green patch of the city — and come back noticing things we’d walked past a hundred times.",
    activities: ["Guided nature walk", "Leaf & bark rubbing", "Sound mapping", "Nature journaling"],
    core: ["Nature immersion", "Observation", "Curiosity"],
    venues: [["KBR National Park", "Hyderabad", PHOTO.forest], ["Botanical Gardens", "Hyderabad", PHOTO.forestMtn], ["Cubbon Park", "Bengaluru", PHOTO.hikeTrail]] },
  { slug: "summit-snack-club", name: "Summit Snack Club", real: "Hike", category: "in-city", duration: "3h", age: "5+",
    image: PHOTO.hikeTrail, sticker: "climb-it",
    essence: "An early start, a short climb and the best breakfast you’ll eat all month — at the top. A beginner-friendly hike that proves big views don’t need big trips.",
    activities: ["Sunrise hike", "Trail games", "Summit breakfast", "Rock-hopping"],
    core: ["Adventure", "Fitness", "Teamwork"],
    venues: [["Ananthagiri Hills", "Vikarabad", PHOTO.forestMtn], ["Khajaguda Rocks", "Hyderabad", PHOTO.badamiRock], ["Skandagiri", "Bengaluru", PHOTO.hikeHill]] },
  { slug: "spider-mode", name: "Spider Mode", real: "Rock Climbing", category: "in-city", duration: "3h", age: "8+",
    image: PHOTO.climb, sticker: "climb-it",
    essence: "Fingers on granite, a rope you learn to trust, and a wall that looked impossible ten minutes ago. Certified instructors, proper gear, and a lot of cheering from below.",
    activities: ["Bouldering", "Top-rope climbing", "Knot tying", "Belay basics"],
    core: ["Adventure", "Courage", "Trust"],
    venues: [["Khajaguda Rocks", "Hyderabad", PHOTO.badamiRock], ["Turahalli", "Bengaluru", PHOTO.climb]] },
  { slug: "fibonacci-forest", name: "Fibonacci Forest", real: "Maths in Nature", category: "in-city", duration: "3h", age: "7+",
    image: PHOTO.butterfly, sticker: "stay-curious",
    essence: "Spirals in sunflowers, symmetry in wings, fractals in ferns. Kids go hunting for the maths hiding in plain sight — and suddenly numbers have a reason to exist.",
    activities: ["Pattern hunts", "Measuring trees", "Symmetry art", "Estimation games"],
    core: ["Learning", "Logic", "Observation"],
    venues: [["Botanical Gardens", "Hyderabad", PHOTO.forest], ["Lalbagh", "Bengaluru", PHOTO.forestMtn]] },
  { slug: "bug-detectives", name: "Bug Detectives", real: "Insect Exploration", category: "in-city", duration: "3h", age: "5+",
    image: PHOTO.bug, sticker: "stay-curious",
    essence: "Magnifying glasses out. Under every leaf is a tiny world with its own architects, hunters and hiders — and our young detectives are on the case.",
    activities: ["Insect safari", "Magnifier observation", "Bug hotel building", "Field sketching"],
    core: ["Biodiversity", "Curiosity", "Science"],
    venues: [["KBR National Park", "Hyderabad", PHOTO.forest], ["Ikigai Farms", "Ousapalle", PHOTO.farmBoy]] },
  { slug: "muddy-boots-farm-day", name: "Muddy Boots Farm Day", real: "Farm Experience", category: "in-city", duration: "day", age: "5+",
    image: PHOTO.farmSheep, sticker: "mud-approved",
    essence: "Where does food actually come from? Kids sow, water, harvest, feed the animals and cook what they picked. Expect mud. Encourage mud.",
    activities: ["Sowing & harvesting", "Animal care", "Composting", "Outdoor cooking"],
    core: ["Food systems", "Sustainability", "Life skills"],
    venues: [["Ikigai Farms", "Ousapalle", PHOTO.farmBoy], ["Farm stay", "Shamirpet", PHOTO.farmSheep]] },
  { slug: "natures-architects", name: "Nature’s Architects", real: "Nature’s Architects", category: "in-city", duration: "3h", age: "7+",
    image: PHOTO.bird, sticker: "certified-explorer",
    essence: "Weaver birds, termites, spiders and bees are the original engineers. We study how they build — then try (and hilariously fail, then succeed) to build like them.",
    activities: ["Nest & hive study", "Shelter building", "Mud architecture", "Design challenges"],
    core: ["STEM", "Design thinking", "Teamwork"],
    venues: [["Ikigai Farms", "Ousapalle", PHOTO.farmBoy], ["KBR National Park", "Hyderabad", PHOTO.forest]] },
  { slug: "starry-night", name: "Starry Night", real: "Star Gazing", category: "overnight", duration: "overnight", age: "5+",
    image: PHOTO.starsTent, sticker: "under-the-stars",
    essence: "We learn how a telescope works, then point it at the moon, Saturn’s rings and whatever else the sky offers up — followed by farm activities, a campfire and a night under the stars.",
    activities: ["Telescope basics", "Stargazing", "Moon & planet viewing", "Water therapy", "Campfire"],
    core: ["Astronomy", "Wonder", "Nature immersion"],
    venues: [["Ikigai Farms", "Kukinda, Ousapalle", PHOTO.telescope], ["Ananthagiri Hills", "Vikarabad", PHOTO.starsMan]] },

  // ---------- Overnight ----------
  { slug: "time-travellers", name: "Time Travellers", real: "Cultural & Heritage Exploration", category: "overnight", duration: "overnight", age: "8+",
    image: PHOTO.hampiArch, sticker: "find-your-own-path",
    essence: "Old stones have the best stories. We wander forts, step-wells and temple towns with storytellers, sketchbooks and a lot of “wait, how did they build that?”",
    activities: ["Heritage walks", "Storytelling", "Architecture sketching", "Local food trails"],
    core: ["History", "Culture", "Curiosity"],
    venues: [["Golconda Fort", "Hyderabad", PHOTO.hampiTemple], ["Warangal Fort", "Warangal", PHOTO.hampi]] },
  { slug: "beyond-badami", name: "Beyond Badami", real: "Badami Caves", category: "overnight", duration: "overnight", age: "10+",
    image: PHOTO.badami, sticker: "certified-explorer",
    essence: "Sandstone cliffs, 6th-century cave temples and a lake that glows at sunset. A blast from the past with some bouldering thrown in.",
    activities: ["Cave temple exploration", "Sandstone bouldering", "Sunset lake walk", "Sketching"],
    core: ["Heritage", "Adventure", "Reflection"],
    venues: [["Badami", "Karnataka", PHOTO.badami], ["Aihole & Pattadakal", "Karnataka", PHOTO.badamiRock]] },
  { slug: "monsoon-in-the-sahyadris", name: "Monsoon in the Sahyadris", real: "Sahyadris", category: "overnight", duration: "overnight", age: "10+",
    image: PHOTO.sahyadri, sticker: "nature-kid",
    essence: "Waterfalls appear out of nowhere, the hills turn impossibly green and the clouds walk with you. A monsoon trek for those who don’t mind getting gloriously wet.",
    activities: ["Monsoon trekking", "Waterfall walks", "Fort climbs", "Campfire cooking"],
    core: ["Adventure", "Resilience", "Nature immersion"],
    venues: [["Malshej Ghat", "Maharashtra", PHOTO.sahyadriRoad], ["Rajmachi", "Maharashtra", PHOTO.sahyadri]] },
  { slug: "hues-of-hampi", name: "Hues of Hampi", real: "Hampi", category: "overnight", duration: "overnight", age: "8+",
    image: PHOTO.hampi, sticker: "find-your-own-path",
    essence: "A boulder-strewn kingdom of ruins, coracle rides and sunsets that turn everything orange. History you can climb on.",
    activities: ["Ruins exploration", "Coracle ride", "Bouldering", "Sunset at Matanga Hill"],
    core: ["Heritage", "Adventure", "Wonder"],
    venues: [["Hampi", "Karnataka", PHOTO.hampi], ["Anegundi", "Karnataka", PHOTO.hampiArch]] },

  // ---------- Travel immersions ----------
  { slug: "into-the-sal-forest", name: "Into the Sal Forest", real: "Jungle Trek in Chhattisgarh", category: "travel", duration: "multiday", age: "12+",
    image: PHOTO.forestMtn, sticker: "no-wifi-better-connection",
    essence: "Deep forest, tribal villages and waterfalls most maps forget. Days of walking under sal trees, nights of local food and stories.",
    activities: ["Jungle trekking", "Village homestays", "Waterfall swims", "Tribal craft workshops"],
    core: ["Nature immersion", "Culture", "Self-reliance"],
    venues: [["Bastar", "Chhattisgarh", PHOTO.forestMtn], ["Chitrakote Falls", "Chhattisgarh", PHOTO.meghFalls]] },
  { slug: "clouds-and-living-roots", name: "Clouds & Living Roots", real: "Explore Meghalaya", category: "travel", duration: "multiday", age: "12+",
    image: PHOTO.meghBridge, sticker: "no-wifi-better-connection",
    essence: "Bridges grown from tree roots, rivers so clear the boats look like they float in air, and villages that live with the forest. The abode of clouds, on foot.",
    activities: ["Living root bridge trek", "River kayaking", "Cave exploration", "Village stays"],
    core: ["Culture", "Ecology", "Adventure"],
    venues: [["Nongriat", "Meghalaya", PHOTO.meghBridge], ["Dawki", "Meghalaya", PHOTO.meghRiver], ["Cherrapunji", "Meghalaya", PHOTO.meghFalls]] },
  { slug: "ahobilam-spiritual-adventure", name: "Ahobilam Spiritual Adventure", real: "Ahobilam", category: "travel", duration: "multiday", age: "10+",
    image: PHOTO.forest, sticker: "find-your-own-path",
    essence: "Nine cave temples scattered across the Nallamala forest, linked by streams, boulders and stairways. Half pilgrimage, half proper adventure.",
    activities: ["Forest trekking", "Temple circuit", "Stream crossings", "Mythology storytelling"],
    core: ["Culture", "Adventure", "Reflection"],
    venues: [["Ahobilam", "Andhra Pradesh", PHOTO.forest], ["Nallamala Forest", "Andhra Pradesh", PHOTO.deer]] },

  // ---------- Himalayan ----------
  { slug: "thin-air-club", name: "Thin Air Club", real: "Himalayan Trek / Expedition", category: "himalayan", duration: "multiday", age: "12+",
    image: PHOTO.himalaya, sticker: "climb-it",
    essence: "Meadows, glaciers and a summit morning you’ll never forget. A properly guided Himalayan trek that builds grit one switchback at a time.",
    activities: ["High-altitude trekking", "Camp craft", "Navigation", "Summit push"],
    core: ["Adventure", "Resilience", "Leadership"],
    venues: [["Kedarkantha", "Uttarakhand", PHOTO.himalayaSnow], ["Hampta Pass", "Himachal Pradesh", PHOTO.himalayaMeadow]] },
  { slug: "mountain-miles", name: "Mountain Miles", real: "Himalayan Road Trip", category: "himalayan", duration: "multiday", age: "10+",
    image: PHOTO.himalayaDonkey, sticker: "find-your-own-path",
    essence: "Prayer flags, high passes, roadside chai and a playlist the whole van agrees on. The Himalaya at the speed of a road trip.",
    activities: ["High-pass drives", "Monastery visits", "Short hikes", "Village stays"],
    core: ["Culture", "Wonder", "Togetherness"],
    venues: [["Spiti Valley", "Himachal Pradesh", PHOTO.himalayaDonkey], ["Ladakh", "Ladakh", PHOTO.himalaya]] },
  { slug: "slow-mountain-days", name: "Slow Mountain Days", real: "Slow Travel", category: "himalayan", duration: "multiday", age: "All ages",
    image: PHOTO.himalayaMeadow, sticker: "no-wifi-better-connection",
    essence: "No rush, no checklist. Village walks, long lunches, apple orchards and evenings that end whenever they end.",
    activities: ["Village walks", "Farm visits", "Journaling", "Local cooking"],
    core: ["Slow living", "Reflection", "Culture"],
    venues: [["Landour", "Uttarakhand", PHOTO.himalayaMeadow], ["Tirthan Valley", "Himachal Pradesh", PHOTO.meghRiver]] },

  // ---------- Flagship ----------
  { slug: "wild-together", name: "Wild Together", real: "Parent–Child Bonding", category: "flagship", duration: "overnight", age: "Kids 5+ with a parent",
    image: PHOTO.parentChild, sticker: "mud-approved",
    essence: "One parent, one kid, zero screens. Pitch a tent together, cook together, get lost (a little) together — and go home with stories you’ll both tell for years.",
    activities: ["Tent pitching", "Trail challenges", "Campfire cooking", "Night walk"],
    core: ["Bonding", "Play", "Nature immersion"],
    venues: [["Ikigai Farms", "Ousapalle", PHOTO.parentShoulders], ["Ananthagiri Hills", "Vikarabad", PHOTO.bootsPath]] },
  { slug: "teach-outside-the-box", name: "Teach Outside the Box", real: "Educator Empowerment Program", category: "flagship", duration: "day", age: "Educators",
    image: PHOTO.kidsDrawing, sticker: "learning-happens-outside",
    essence: "For teachers who want their students to look forward to Monday. Hands-on training in outdoor and experiential teaching you can use the very next day.",
    activities: ["Outdoor lesson design", "Facilitation skills", "Risk management", "Reflection circles"],
    core: ["Pedagogy", "Facilitation", "Confidence"],
    venues: [["Your school campus", "Anywhere in India", PHOTO.kidsDrawing], ["Ikigai Farms", "Ousapalle", PHOTO.farmBoy]] },
];

/* Placeholder events. Columns match /data/events-template.csv */
const SAMPLE_EVENTS = [
  { id: "starry-night-nov", program: "starry-night", title: "Starry Night", start: "2026-11-07", end: "2026-11-08", city: "Hyderabad", venue: "Ikigai Farms, Ousapalle", age: "5–50 yrs", price: 3000, price_note: "Kids below 12: ₹2,500", seats_left: 9, seats_total: 25, departure: "Sat 4 PM", return: "Sun 2 PM", includes: "Travel, stay, food, activities", payment: "razorpay", payment_link: "", image: "" },
  { id: "spider-mode-nov", program: "spider-mode", title: "Spider Mode", start: "2026-11-15", end: "", city: "Hyderabad", venue: "Khajaguda Rocks", age: "8+", price: 1200, price_note: "", seats_left: 6, seats_total: 15, departure: "6:30 AM", return: "9:30 AM", includes: "Gear, instructors, breakfast", payment: "razorpay", payment_link: "", image: "" },
  { id: "bug-detectives-nov", program: "bug-detectives", title: "Bug Detectives", start: "2026-11-22", end: "", city: "Hyderabad", venue: "KBR National Park", age: "5–12 yrs", price: 799, price_note: "", seats_left: 12, seats_total: 20, departure: "7 AM", return: "10 AM", includes: "Magnifier kit, snacks", payment: "razorpay", payment_link: "", image: "" },
  { id: "hues-of-hampi-dec", program: "hues-of-hampi", title: "Hues of Hampi", start: "2026-12-04", end: "2026-12-06", city: "Hampi", venue: "Hampi, Karnataka", age: "8+", price: 9500, price_note: "", seats_left: 7, seats_total: 18, departure: "Thu 9 PM, Hyderabad", return: "Sun 7 AM", includes: "Travel, stay, food, guides", payment: "upi", payment_link: "", image: "" },
  { id: "muddy-boots-dec", program: "muddy-boots-farm-day", title: "Muddy Boots Farm Day", start: "2026-12-13", end: "", city: "Hyderabad", venue: "Ikigai Farms, Ousapalle", age: "5+", price: 1500, price_note: "", seats_left: 14, seats_total: 25, departure: "7 AM", return: "5 PM", includes: "Travel, lunch, activities", payment: "razorpay", payment_link: "", image: "" },
  { id: "wild-together-dec", program: "wild-together", title: "Wild Together", start: "2026-12-19", end: "2026-12-20", city: "Hyderabad", venue: "Ananthagiri Hills", age: "Kids 5+ with a parent", price: 6500, price_note: "Per parent–child pair", seats_left: 5, seats_total: 12, departure: "Sat 8 AM", return: "Sun 4 PM", includes: "Stay, food, tents, activities", payment: "upi", payment_link: "", image: "" },
  { id: "thin-air-dec", program: "thin-air-club", title: "Thin Air Club — Kedarkantha", start: "2026-12-24", end: "2026-12-30", city: "Dehradun", venue: "Kedarkantha, Uttarakhand", age: "12+", price: 18500, price_note: "Ex-Dehradun", seats_left: 10, seats_total: 20, departure: "Dehradun, 7 AM", return: "Dehradun, 6 PM", includes: "Stay, food, guides, permits", payment: "upi", payment_link: "", image: "" },
  { id: "beyond-badami-jan", program: "beyond-badami", title: "Beyond Badami", start: "2027-01-09", end: "2027-01-11", city: "Badami", venue: "Badami, Karnataka", age: "10+", price: 9500, price_note: "", seats_left: 15, seats_total: 18, departure: "Fri 9 PM, Hyderabad", return: "Mon 7 AM", includes: "Travel, stay, food, guides", payment: "upi", payment_link: "", image: "" },
  { id: "summit-snack-jan", program: "summit-snack-club", title: "Summit Snack Club", start: "2027-01-17", end: "", city: "Bengaluru", venue: "Skandagiri", age: "5+", price: 999, price_note: "", seats_left: 18, seats_total: 25, departure: "4 AM", return: "11 AM", includes: "Transport, breakfast", payment: "razorpay", payment_link: "", image: "" },
  { id: "meghalaya-feb", program: "clouds-and-living-roots", title: "Clouds & Living Roots", start: "2027-02-06", end: "2027-02-13", city: "Guwahati", venue: "Meghalaya", age: "12+", price: 26000, price_note: "Ex-Guwahati", seats_left: 11, seats_total: 16, departure: "Guwahati, 8 AM", return: "Guwahati, 5 PM", includes: "Stay, food, local travel, guides", payment: "upi", payment_link: "", image: "" },
];

/* ---------- helpers ---------- */
const programBySlug = (s) => PROGRAMS.find((p) => p.slug === s);

function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((c) => c.trim()));
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] || "").trim()])));
}

async function loadEvents() {
  let list = SAMPLE_EVENTS;
  if (SHEET_CSV_URL) {
    try {
      const res = await fetch(SHEET_CSV_URL, { cache: "no-store" });
      if (res.ok) {
        list = parseCSV(await res.text()).map((e) => ({
          ...e,
          price: Number(e.price) || 0,
          seats_left: Number(e.seats_left) || 0,
          seats_total: Number(e.seats_total) || 0,
        }));
      }
    } catch (err) { console.warn("Calendar sheet unavailable, using sample events", err); }
  }
  return list
    .map((e) => {
      const p = programBySlug(e.program) || {};
      return {
        ...e,
        p,
        category: p.category || "in-city",
        duration: p.duration || "3h",
        startDate: new Date(e.start + "T00:00:00"),
        endDate: new Date((e.end || e.start) + "T00:00:00"),
        image: e.image || (p.image ? img(p.image) : img(PHOTO.hills)),
      };
    })
    .sort((a, b) => a.startDate - b.startDate);
}

const fmt = {
  day: (d) => d.toLocaleDateString("en-IN", { day: "numeric" }),
  mon: (d) => d.toLocaleDateString("en-IN", { month: "short" }),
  range(e) {
    const o = { day: "numeric", month: "short" };
    if (!e.end || e.end === e.start) return e.startDate.toLocaleDateString("en-IN", { weekday: "short", ...o });
    return `${e.startDate.toLocaleDateString("en-IN", o)} – ${e.endDate.toLocaleDateString("en-IN", o)}`;
  },
  price: (n) => "₹" + Number(n).toLocaleString("en-IN"),
};
