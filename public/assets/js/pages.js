/* =====================================================================
   Page-specific behaviour. Each page sets <body data-page="...">.
   ===================================================================== */
const PAGE = document.body.dataset.page;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const today = new Date(); today.setHours(0, 0, 0, 0);
const COLOR = (cat) => (CATEGORIES[cat] || CATEGORIES["in-city"]).color;
const eventUrl = (e) => `event.html?id=${encodeURIComponent(e.id)}`;
const programUrl = (p) => `event.html?program=${encodeURIComponent(p.slug)}`;
const observe = (root) => $$("[data-reveal], .split", root).forEach((el) => window.__observe && window.__observe(el));

/* count-up numbers */
function countUps() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "+";
    io.unobserve(el);
    if (REDUCED) { el.textContent = end.toLocaleString("en-IN") + suf; return; }
    const t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, (t - t0) / 1600), v = Math.round(end * (1 - Math.pow(1 - p, 4)));
      el.textContent = v.toLocaleString("en-IN") + (p === 1 ? suf : "");
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.5 });
  $$("[data-count]").forEach((el) => io.observe(el));
}

const miniCard = (e) => `
  <a class="mini" href="${eventUrl(e)}" data-reveal>
    <span class="mini__date" style="background:var(--${COLOR(e.category)})"><span><b>${fmt.day(e.startDate)}</b><small>${fmt.mon(e.startDate)}</small></span></span>
    <span><h4>${esc(e.title)}</h4><p>${esc(e.city)} · ${esc(e.age)} · ${DURATIONS[e.duration]}</p></span>
    <span class="mini__price">${fmt.price(e.price)}</span>
  </a>`;

const ticketCard = (e) => `
  <a class="tix" href="${eventUrl(e)}" data-reveal data-cursor="View">
    <div class="tix__img"><img src="${esc(e.image)}" alt="" loading="lazy"></div>
    <div class="tix__body">
      <small style="color:var(--${COLOR(e.category)}-ink)">${esc(CATEGORIES[e.category].label)}</small>
      <h4>${esc(e.title)}</h4>
      <p>${esc(e.venue)}</p>
      <div class="tags">
        <span class="tag tag--${COLOR(e.category)}">${DURATIONS[e.duration]}</span>
        <span class="tag tag--yellow">Ages ${esc(e.age)}</span>
      </div>
    </div>
    <div class="tix__stub">
      <div class="tix__date">${fmt.range(e)}<small>${esc(e.city)}</small></div>
      <div><div class="tix__price">${fmt.price(e.price)}</div>${e.seats_left && e.seats_left <= 10 ? `<div class="seats">Only ${e.seats_left} seats left</div>` : ""}</div>
    </div>
  </a>`;

/* ================================ HOME ================================ */
/* hero pills: sit in the empty space beside the shorter headline lines,
   a small gap away from the letters, instead of on top of them */
function placePills() {
  const h = $(".headline");
  if (!h) return;
  const lines = $$(".line", h);
  const spots = [
    [".sticker--blue", 1, "right"], [".sticker--purple", 1, "left"],
    [".sticker--pink", 3, "right"], [".sticker--green", 3, "left"],
  ];
  const place = () => {
    const phone = innerWidth <= 720;
    spots.forEach(([sel, li, side]) => {
      const pill = $(sel, h), line = lines[li];
      if (!pill || !line) return;
      if (phone) { pill.removeAttribute("data-placed"); ["left", "top", "right", "bottom"].forEach((p) => (pill.style[p] = "")); return; }
      const words = $$(".w", line);
      const first = words[0], last = words[words.length - 1];
      const gap = 14;
      const top = line.offsetTop + line.offsetHeight / 2 - pill.offsetHeight / 2;
      const left = side === "right" ? last.offsetLeft + last.offsetWidth + gap : first.offsetLeft - pill.offsetWidth - gap;
      Object.assign(pill.style, { top: top + "px", left: left + "px", right: "auto", bottom: "auto" });
      pill.dataset.placed = "";
    });
  };
  place();
  document.fonts && document.fonts.ready.then(place);
  addEventListener("resize", place, { passive: true });
}

async function home() {
  placePills();
  countUps();

  // checklist
  const msgs = [
    "If you had to think about it… we should probably talk.",
    "One! A promising start. Let’s get you a second.",
    "Two. You’re halfway out the door.",
    "Three! Okay, you’re basically an explorer already.",
    "Four?! We need you on our next trip.",
    "All five. Please come lead one of our camps. 🏕️",
  ];
  const btns = $$("#qList button");
  btns.forEach((b) => b.addEventListener("click", (ev) => {
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", on);
    const n = btns.filter((x) => x.getAttribute("aria-pressed") === "true").length;
    $("#qResult").textContent = msgs[n];
    if (on) { const r = b.getBoundingClientRect(); burst(r.left + 30, r.top + r.height / 2, n === 5 ? 40 : 10); }
  }));

  // rotating "moments" line
  const lines = ["Discover confidence.", "Learn through doing.", "Work together naturally.", "Disconnect from routine.", "Reconnect with the world around them.", "Realise they’re capable of much more than they thought."];
  const rot = $("#rotator"); let i = 0;
  setInterval(() => {
    i = (i + 1) % lines.length;
    if (REDUCED) { rot.textContent = lines[i]; return; }
    rot.animate([{ opacity: 1, transform: "none", filter: "blur(0)" }, { opacity: 0, transform: "translateY(-14px)", filter: "blur(6px)" }], { duration: 280, fill: "forwards" }).onfinish = () => {
      rot.textContent = lines[i];
      rot.animate([{ opacity: 0, transform: "translateY(14px)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" });
    };
  }, 2400);

  // marquee
  const words = [["Rock climbing", "climb-it"], ["Stargazing", "under-the-stars"], ["Mud play", "mud-approved"], ["Campfires", "campfire-stories"], ["Heritage walks", "find-your-own-path"], ["Bug hunts", "stay-curious"], ["No Wi-Fi", "no-wifi-better-connection"]];
  const half = words.map(([w, s]) => `<span>${w}</span><img src="${STK(s)}" alt="">`).join("");
  $("#marquee").innerHTML = half + half;

  // journal strip (placeholder stories)
  const journal = [
    [PHOTO.hampi, "Hues of Hampi", "Dec"], [PHOTO.campfireNight, "Campfire stories", "Nov"], [PHOTO.climb, "First climb!", "Nov"],
    [PHOTO.starsTent, "Starry Night", "Oct"], [PHOTO.farmBoy, "Muddy Boots", "Oct"], [PHOTO.meghBridge, "Living roots", "Sep"], [PHOTO.bug, "Bug detectives", "Sep"],
  ];
  $("#journalStrip").innerHTML = journal.map(([p, cap, d], k) => `
    <figure class="polaroid" style="--r:${[-4, 3, -2, 5, -5, 2, -3][k]}deg" data-reveal>
      <span class="tape ${["", "tape--blue", "tape--pink"][k % 3]}"></span>
      <span class="date">${d}</span>
      <img src="${img(p, 500, 500)}" alt="" loading="lazy"><figcaption>${cap}</figcaption>
    </figure>`).join("");
  observe($("#journalStrip"));

  // events → poster, hero card, list
  const events = (await loadEvents()).filter((e) => e.endDate >= today);
  if (!events.length) return;
  const e = events[0], p = e.p;
  $("#pTitle").textContent = e.title;
  $("#pWhen span").textContent = `${fmt.range(e)} · ${e.city}`;
  $("#pFacts").innerHTML = [["Ages", e.age], ["Format", DURATIONS[e.duration].split(" (")[0]], ["Where", e.venue.split(",")[0]]]
    .map(([k, v]) => `<div><small>${k}</small>${esc(v)}</div>`).join("");
  $("#pTicket").textContent = fmt.price(e.price);
  $("#pSeats").textContent = e.seats_left ? `${e.seats_left} seats left` : "Book now";
  $("#pBook").href = eventUrl(e);
  if (p && p.sticker) $("#pSticker").src = STK(p.sticker);
  if (p && p.venues && p.venues[0]) $("#pStamp").src = img(p.venues[0][2], 200, 250);

  const hc = $("#heroEvent");
  hc.href = eventUrl(e);
  $("img", hc).src = img(p.image || PHOTO.hills, 400, 260);
  $(".event-card__title", hc).textContent = e.title;
  $(".event-card__desc", hc).textContent = (p.essence || "").split(/[.—]/)[0] + ".";
  $(".event-card__meta", hc).textContent = `${fmt.range(e)} · Ages ${e.age} · ${e.city}`;

  $("#coming").innerHTML = events.slice(1, 5).map(miniCard).join("");
  observe($("#coming"));
}

/* ============================== PROGRAMS ============================== */
function programs() {
  const root = $("#folders");
  const order = ["in-city", "overnight", "travel", "himalayan", "flagship"];
  const stickers = { "in-city": "mud-approved", overnight: "under-the-stars", travel: "no-wifi-better-connection", himalayan: "climb-it", flagship: "certified-explorer" };
  root.innerHTML = order.map((cat, n) => {
    const c = CATEGORIES[cat], list = PROGRAMS.filter((p) => p.category === cat);
    // pick a column count that the cards fill; when one slot would be left over,
    // the first card becomes a wide "featured" card so no row is left half-empty
    const count = list.length;
    const cols = count <= 4 ? count : count % 3 === 0 || count === 5 ? 3 : 4;
    const feat = count > 4 && (count + 1) % cols === 0;
    return `
    <section class="folder c-${c.color}" id="${cat === "flagship" ? "flagship" : cat}" data-cat="${cat}" data-reveal>
      <span class="folder__tab">✦ ${String(n + 1).padStart(2, "0")} · ${c.label}</span>
      <div class="folder__body">
        <img class="stk" src="${STK(stickers[cat])}" alt="" style="--r:${n % 2 ? 8 : -8}deg">
        <div class="folder__head"><div><h2>${c.label}</h2><p>${c.blurb}</p></div><span class="tag" style="background:#fff">${list.length} experiences</span></div>
        <div class="prog-grid" style="--cols:${cols}">${list.map((p, k) => `
          <a class="prog${feat && k === 0 ? " prog--feat" : ""}" href="${programUrl(p)}" data-dur="${p.duration}" data-age="${esc(p.age)}" data-cursor="Peek inside">
            <div class="prog__img"><img src="${img(p.image, 600, 420)}" alt="" loading="lazy"><img class="stk" src="${STK(p.sticker)}" alt="" style="--r:${Math.round(Math.random() * 20 - 10)}deg"></div>
            <div class="prog__body">
              <p class="prog__real">${esc(p.real)}</p>
              <h3>${esc(p.name)}</h3>
              <p class="prog__teaser">${esc(p.essence.split(/(?<=\.)\s/)[0])}</p>
              <div class="prog__meta">
                <span>${DURATIONS[p.duration].split(" (")[0]}</span><span>Ages ${esc(p.age)}</span>
                <span class="prog__next" data-next="${p.slug}">On request</span>
                <span class="prog__go" aria-hidden="true">→</span>
              </div>
            </div>
          </a>`).join("")}</div>
      </div>
    </section>`;
  }).join("");
  observe(root);

  // stamp each card with its next date from the calendar
  loadEvents().then((events) => {
    $$("[data-next]", root).forEach((el) => {
      const e = events.find((x) => x.program === el.dataset.next && x.endDate >= today);
      if (e) { el.textContent = `Next: ${fmt.day(e.startDate)} ${fmt.mon(e.startDate)}`; el.classList.add("on"); }
    });
  });

  // filters
  let cat = "all";
  const dur = $("#fDur"), age = $("#fAge");
  const ageOk = (a, want) => {
    if (want === "all") return true;
    const n = parseInt(a, 10);
    if (isNaN(n)) return want === "adults" ? /educator|all/i.test(a) : /all|kids/i.test(a);
    return want === "kids" ? n <= 8 : want === "teens" ? n <= 12 : true;
  };
  const apply = () => {
    let shown = 0;
    $$(".folder", root).forEach((f) => {
      const catOk = cat === "all" || f.dataset.cat === cat;
      let n = 0;
      $$(".prog", f).forEach((p) => {
        const ok = catOk && (dur.value === "all" || p.dataset.dur === dur.value) && ageOk(p.dataset.age, age.value);
        p.classList.toggle("hide", !ok); if (ok) n++;
      });
      f.style.display = n ? "" : "none"; shown += n;
    });
    $("#empty").hidden = shown > 0;
  };
  // bring the results into view just below the fixed nav + sticky filter bar
  const showResults = () => {
    const target = $$(".folder", root).find((f) => f.style.display !== "none") || $("#empty");
    const bar = $(".filters-wrap");
    // where the bar sits once pinned (its sticky top + its height), not where it is right now
    const offset = (bar ? (parseFloat(getComputedStyle(bar).top) || 78) + bar.offsetHeight : 150) + 16;
    const top = target.getBoundingClientRect().top + scrollY - offset;
    scrollTo({ top: Math.max(0, top), behavior: REDUCED ? "auto" : "smooth" });
  };
  const change = () => { apply(); showResults(); };
  $$("#fCats .fbtn").forEach((b) => b.addEventListener("click", () => {
    $$("#fCats .fbtn").forEach((x) => x.setAttribute("aria-pressed", x === b));
    cat = b.dataset.cat; change();
  }));
  dur.addEventListener("change", change); age.addEventListener("change", change);
}

/* =============================== SCHOOLS ============================== */
function schools() {
  $$(".pw").forEach((pw) => {
    const btn = $(".pw__btn", pw);
    btn.addEventListener("click", () => {
      const open = !pw.classList.contains("open");
      $$(".pw.open").forEach((o) => { o.classList.remove("open"); $(".pw__btn", o).setAttribute("aria-expanded", "false"); });
      if (open) {
        pw.classList.add("open"); btn.setAttribute("aria-expanded", "true");
        $$(".pw__prog", pw).forEach((p, k) => p.style.setProperty("--k", k));
        setTimeout(() => (lenis ? lenis.scrollTo(pw, { offset: -20 }) : pw.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" })), 60);
      }
    });
  });
}

/* =============================== CALENDAR ============================= */
async function calendar() {
  const events = (await loadEvents()).filter((e) => e.endDate >= today);
  const list = $("#evList"), grid = $("#calGrid"), title = $("#calTitle");
  let view = new Date(today.getFullYear(), today.getMonth(), 1);
  if (events[0] && events[0].startDate > new Date(today.getFullYear(), today.getMonth() + 1, 0)) view = new Date(events[0].startDate.getFullYear(), events[0].startDate.getMonth(), 1);
  let selected = null;

  // filter options from data
  const cities = [...new Set(events.map((e) => e.city))].sort();
  $("#fCity").innerHTML = `<option value="all">All cities</option>` + cities.map((c) => `<option>${esc(c)}</option>`).join("");
  const f = { city: $("#fCity"), dur: $("#fDur"), cat: $("#fCat") };
  $("#fCat").innerHTML = `<option value="all">All categories</option>` + Object.entries(CATEGORIES).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("");

  const passes = (e) => (f.city.value === "all" || e.city === f.city.value) && (f.dur.value === "all" || e.duration === f.dur.value) && (f.cat.value === "all" || e.category === f.cat.value);
  const sameDay = (a, b) => a.toDateString() === b.toDateString();
  const onDay = (d) => events.filter((e) => passes(e) && d >= e.startDate && d <= e.endDate);

  function drawCal() {
    title.textContent = view.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    const first = (view.getDay() + 6) % 7, days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    let html = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => `<div class="cal__dow">${d}</div>`).join("");
    const start = new Date(view); start.setDate(1 - first);
    for (let k = 0; k < 42; k++) {
      const d = new Date(start); d.setDate(start.getDate() + k);
      if (k >= 35 && d.getMonth() !== view.getMonth()) break;
      const evs = onDay(d), out = d.getMonth() !== view.getMonth();
      const cls = ["cal__day", out && "out", sameDay(d, today) && "today", evs.length && "has", selected && sameDay(d, selected) && "sel"].filter(Boolean).join(" ");
      html += `<button class="${cls}" ${evs.length ? `data-d="${d.toISOString()}" style="--dot:var(--${COLOR(evs[0].category)}-ink)" aria-label="${d.toDateString()}: ${evs.map((e) => esc(e.title)).join(", ")}"` : 'tabindex="-1" aria-hidden="true"'}>${d.getDate()}</button>`;
    }
    grid.innerHTML = html;
  }
  function drawList() {
    let evs = events.filter(passes);
    if (selected) evs = onDay(selected);
    $("#listTitle").textContent = selected ? selected.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) : `${evs.length} upcoming experience${evs.length === 1 ? "" : "s"}`;
    $("#clearDay").hidden = !selected;
    list.innerHTML = evs.length ? evs.map(ticketCard).join("") : `<p class="empty">Nothing matches those filters yet — <a class="arrow-link" href="https://wa.me/918501801995">ask us what’s coming <span>→</span></a></p>`;
    observe(list);
  }
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-d]"); if (!b) return;
    const d = new Date(b.dataset.d);
    selected = selected && sameDay(selected, d) ? null : d;
    drawCal(); drawList();
    if (selected) { const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 10); }
  });
  $("#prevM").onclick = () => { view.setMonth(view.getMonth() - 1); drawCal(); };
  $("#nextM").onclick = () => { view.setMonth(view.getMonth() + 1); drawCal(); };
  $("#clearDay").onclick = () => { selected = null; drawCal(); drawList(); };
  Object.values(f).forEach((s) => s.addEventListener("change", () => { selected = null; drawCal(); drawList(); }));
  $("#legend").innerHTML = Object.values(CATEGORIES).map((c) => `<span><i style="background:var(--${c.color}-ink)"></i>${c.label.split(" ")[0]}</span>`).join("");
  drawCal(); drawList();
}

/* ================================ EVENT =============================== */
async function eventPage() {
  const q = new URLSearchParams(location.search);
  const events = await loadEvents();
  let ev = q.get("id") ? events.find((e) => e.id === q.get("id")) : null;
  const p = ev ? ev.p : programBySlug(q.get("program")) || PROGRAMS.find((x) => x.slug === "starry-night");
  const runs = events.filter((e) => e.program === p.slug && e.endDate >= today);
  if (!ev && runs.length) ev = runs[0];
  const c = CATEGORIES[p.category];

  document.title = `${p.name} — Outdoor Classroom`;
  $("#evImg").src = img(p.image, 2000, 1100);
  $("#evReal").textContent = `${c.label} · ${p.real}`;
  $("#evTitle").textContent = p.name;
  $("#evSticker").src = STK(p.sticker);
  $("#evCrumb").textContent = p.name;
  $("#evTags").innerHTML = `<span class="tag tag--${c.color}">${DURATIONS[p.duration]}</span><span class="tag tag--yellow">Ages ${esc(p.age)}</span>` + (ev ? `<span class="tag tag--pink">${fmt.range(ev)} · ${esc(ev.city)}</span>` : "");
  $("#evEssence").textContent = p.essence;

  const facts = [["Who it’s for", p.category === "flagship" ? p.age : `Ages ${p.age}`, "green"], ["Duration", DURATIONS[p.duration], "yellow"], ["Group size", ev && ev.seats_total ? `Up to ${ev.seats_total}` : "12–25", "blue"], ["Category", c.label, "purple"]];
  $("#evFacts").innerHTML = facts.map(([k, v, col]) => `<div class="tile tile--${col}" data-reveal><small>${k}</small><b>${esc(v)}</b></div>`).join("");
  $("#evActs").innerHTML = p.activities.map((a, k) => `<span class="tag tag--${["green", "yellow", "pink", "blue", "purple", "orange"][k % 6]}">${esc(a)}</span>`).join("");
  const icons = ["🌿", "🧭", "🔥", "⭐", "🧠", "🤝"];
  $("#evCore").innerHTML = p.core.map((x, k) => `<div><i style="background:var(--${["green", "yellow", "pink", "blue", "purple", "orange"][k % 6]})">${icons[k % icons.length]}</i>${esc(x)}</div>`).join("");
  $("#evVenues").innerHTML = p.venues.map(([n, where, ph]) => `
    <a class="pcard venue" href="#"><img src="${img(ph, 600, 750)}" alt="" loading="lazy">
      <div class="chip"><span class="chip__icon" style="background:var(--${c.color});color:var(--${c.color}-ink)"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg></span><div><h4>${esc(n)}</h4><p>${esc(where)}</p></div></div></a>`).join("");
  $("#vPrev").onclick = () => $("#evVenues").scrollBy({ left: -320, behavior: "smooth" });
  $("#vNext").onclick = () => $("#evVenues").scrollBy({ left: 320, behavior: "smooth" });

  // booking card
  const book = $("#book");
  if (ev) {
    const pct = ev.seats_total ? Math.round(((ev.seats_total - ev.seats_left) / ev.seats_total) * 100) : 0;
    const pay = ev.payment === "upi"
      ? `<button class="dark-btn magnetic" id="payBtn">Pay via UPI QR →</button>`
      : `<a class="dark-btn magnetic" href="${esc(ev.payment_link || "https://wa.me/918501801995?text=" + encodeURIComponent("Hi! I'd like to book " + ev.title + " (" + fmt.range(ev) + ")"))}" ${ev.payment_link ? 'target="_blank" rel="noopener"' : ""}>Book with Razorpay →</a>`;
    book.innerHTML = `
      <span class="tape"></span>
      <p class="book__price">${fmt.price(ev.price)} <small>/ person</small></p>
      <p class="book__note">${esc(ev.price_note || "Includes " + (ev.includes || "everything you need"))}</p>
      <dl>
        <dt>Dates</dt><dd>${fmt.range(ev)}</dd>
        <dt>Where</dt><dd>${esc(ev.venue)}</dd>
        ${ev.departure ? `<dt>Departure</dt><dd>${esc(ev.departure)}</dd>` : ""}
        ${ev.return ? `<dt>Return</dt><dd>${esc(ev.return)}</dd>` : ""}
        <dt>Includes</dt><dd>${esc(ev.includes)}</dd>
      </dl>
      ${ev.seats_total ? `<small style="font-weight:600">${ev.seats_left} of ${ev.seats_total} seats left</small><div class="seatbar"><i style="width:${pct}%"></i></div>` : ""}
      ${pay}
      <a class="ghost-btn" href="https://wa.me/918501801995">Ask a question</a>
      ${runs.length > 1 ? `<div class="book__dates"><small style="font:700 11px var(--f-mono);letter-spacing:.1em;text-transform:uppercase;color:#888">Other dates</small>${runs.map((r) => `<a href="${eventUrl(r)}" class="${r.id === ev.id ? "on" : ""}"><span>${fmt.range(r)} · ${esc(r.city)}</span><b>${fmt.price(r.price)}</b></a>`).join("")}</div>` : ""}`;
    const pb = $("#payBtn");
    if (pb) pb.onclick = () => { $("#qrModal").hidden = false; $("#qrAmt").textContent = fmt.price(ev.price); };
  } else {
    book.innerHTML = `<span class="tape"></span><p class="book__price" style="font-size:28px">No dates yet</p><p class="book__note">This one runs on request — for schools, groups and families.</p><a class="dark-btn" href="https://wa.me/918501801995?text=${encodeURIComponent("Hi! I'm interested in " + p.name)}">Enquire on WhatsApp →</a><a class="ghost-btn" href="calendar.html">See the calendar</a>`;
  }
  $("#qrClose").onclick = () => ($("#qrModal").hidden = true);
  $("#qrModal").addEventListener("click", (e) => { if (e.target.id === "qrModal") e.target.hidden = true; });

  // more from the calendar
  const more = events.filter((e) => e.endDate >= today && e.program !== p.slug).slice(0, 3);
  $("#more").innerHTML = more.map(ticketCard).join("");
  observe(document);
}

/* ------------------------------- boot ------------------------------- */
({ home, programs, schools, calendar, event: eventPage }[PAGE] || (() => {}))();
