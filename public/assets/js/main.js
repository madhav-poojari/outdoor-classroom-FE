/* =====================================================================
   OUTDOOR CLASSROOM — shared behaviour
   nav + footer injection · page transitions · smooth scroll
   reveals · split text · parallax · cursor · ripples · sticker bursts
   ===================================================================== */
document.documentElement.classList.add("js");
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Outdoor Classroom mark, redrawn from the client's logo: sun + line-art mountains.
// Lines use currentColor (white over the hero, ink on light pages); the sun keeps the brand yellow.
const LOGO = `<svg viewBox="0 0 410 300" aria-hidden="true"><circle cx="122" cy="100" r="92" fill="#FDB833"/><g class="stroke" fill="none" stroke-width="11" stroke-linejoin="miter" stroke-linecap="butt"><path d="M6 296L120 110l16 26 78-114 138 274"/><path d="M88 296l76-124"/><path d="M84 294.5h270"/><path d="M296 76l104 204"/></g></svg>`;
const STK = (n) => `assets/stickers/${n}.svg`;

const NAV_LINKS = [
  ["Experiences", "programs.html", "programs"],
  ["Schools", "schools.html", "schools"],
  ["Corporates", "#", ""],
  ["Curated", "#", ""],
  ["Calendar", "calendar.html", "calendar"],
  ["Photo Journal", "#", ""],
  ["About", "#", ""],
];

function renderNav() {
  const host = $("[data-nav]");
  if (!host) return;
  const page = document.body.dataset.page;
  const links = NAV_LINKS.map(([t, h, k]) => `<a href="${h}"${k && (k === page || (page === "event" && k === "programs")) ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  host.outerHTML = `
  <header class="nav">
    <a class="logo" href="index.html" aria-label="Outdoor Classroom home">${LOGO}<span>Outdoor<br>Classroom</span></a>
    <nav class="nav__links glass" aria-label="Main">${links}</nav>
    <div class="nav__actions">
      <a class="icon-btn glass" href="https://wa.me/918501801995" aria-label="Chat on WhatsApp" data-cursor="Say hi">
        <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>
      </a>
      <a class="pill-btn magnetic" href="calendar.html">Find an Experience</a>
      <button class="menu-btn glass" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
    </div>
  </header>
  <div class="mmenu" hidden>${NAV_LINKS.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}<a href="#footer">Contact</a></div>`;

  const btn = $(".menu-btn"), menu = $(".mmenu");
  // keep nav + menu as direct children of <body>: a parent section that forms
  // its own layer (like the hero) would otherwise trap the nav underneath later sections
  document.body.prepend(menu);
  document.body.prepend($(".nav"));
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", open);
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    if (open && !REDUCED) $$("a", menu).forEach((a, k) => a.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: k * 40, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }));
  });
  menu.addEventListener("click", (e) => { if (e.target.tagName === "A") btn.click(); });

  // fixed nav: switch to a solid bar once the page has scrolled
  const nav = $(".nav");
  let solid = null;
  const onScroll = () => {
    const s = scrollY > 24;
    if (s !== solid) { solid = s; nav.classList.toggle("scrolled", s); }
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function renderFooter() {
  const host = $("[data-footer]");
  if (!host) return;
  const ARROW = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  host.outerHTML = `
  <footer class="footer" id="footer">
    <div class="wrap">
      <div class="fbento">
        <div class="ftile ftile--cta">
          <span class="kicker">Ready when you are</span>
          <p class="fcta__title">Go <span class="hl">outside.</span><br>We’ll handle the rest.</p>
          <div class="fcta__btns">
            <a class="pill-btn magnetic" href="calendar.html">Find an experience →</a>
            <a class="ghost-btn" href="https://wa.me/918501801995">Chat on WhatsApp</a>
          </div>
          <img class="stk" src="${STK("no-wifi-better-connection")}" alt="" style="--r:10deg; width:118px; right:26px; top:-30px;">
        </div>

        <nav class="ftile ftile--green" aria-label="Explore">
          <span class="kicker">Explore</span>
          <a href="programs.html">Experiences ${ARROW}</a><a href="calendar.html">Calendar ${ARROW}</a><a href="#">Photo Journal ${ARROW}</a><a href="#">Curated ${ARROW}</a>
        </nav>
        <nav class="ftile ftile--yellow" aria-label="Who it's for">
          <span class="kicker">Who it’s for</span>
          <a href="schools.html">Schools ${ARROW}</a><a href="#">Corporates ${ARROW}</a><a href="programs.html#flagship">Families ${ARROW}</a><a href="programs.html#flagship">Educators ${ARROW}</a>
        </nav>

        <div class="ftile ftile--blue">
          <span class="kicker">Say hello</span>
          <p class="fbig"><a href="tel:+918501801995">+91 85018 01995</a></p>
          <p class="fmail"><a href="mailto:info.outdoorclassroom@gmail.com">info.outdoorclassroom@gmail.com</a></p>
          <p class="fsmall">Flat 402, Harmony Heavens, West Marredpally, Secunderabad, Hyderabad</p>
        </div>
        <div class="ftile ftile--paper">
          <span class="kicker">Follow the trail</span>
          <div class="fsocial">
            <a class="torn" style="background:#FF5C9E;color:#fff" href="https://www.instagram.com/outdoorclassroom.in">Instagram</a>
            <a class="torn" style="background:#2FC26B;color:#fff" href="https://wa.me/918501801995">WhatsApp</a>
          </div>
          <p class="hand" style="font-size:22px;margin:14px 0 0">muddy shoes, happy hearts — since 2014</p>
          <img class="stk" src="${STK("mud-approved")}" alt="" style="--r:-8deg; width:96px; right:14px; bottom:12px;">
        </div>
      </div>

      <a class="fword" href="index.html" aria-label="Outdoor Classroom home">
        <span class="fword__mark">${LOGO}</span>
        <span>Outdoor Classroom</span>
      </a>

      <div class="fbar">
        <p>© ${new Date().getFullYear()} Outdoor Classroom. Learning beyond the classroom.</p>
        <p class="fbar__links"><a href="#">Privacy Policy</a><a href="#">Terms</a><a href="#">Refunds &amp; Cancellations</a><a href="#top">Back to top ↑</a></p>
      </div>
    </div>
  </footer>`;
}

/* ---------- page transitions ---------- */
function curtain() {
  const c = document.createElement("div");
  c.className = "curtain cover";
  c.innerHTML = [0, 1, 2, 3, 4].map((k) => `<i style="--k:${k}"></i>`).join("") + `<div class="curtain__logo">${LOGO.replace(/class="stroke"/g, 'class="stroke" stroke="#141414"')}</div>`;
  document.body.appendChild(c);
  // arriving: lift the curtain
  c.offsetWidth;
  // hide the curtain layer entirely once lifted, so it costs nothing while scrolling
  const park = () => { c.style.visibility = "hidden"; };
  const lift = () => { c.classList.remove("cover"); c.classList.add("lift"); setTimeout(park, 800); };
  setTimeout(lift, 60);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || REDUCED || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || a.getAttribute("href").startsWith("#")) return;
    e.preventDefault();
    c.style.visibility = "";
    c.classList.remove("lift");
    c.offsetWidth;
    c.classList.add("cover");
    setTimeout(() => (location.href = url.href), 650);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) lift(); });
}

/* ---------- scrolling ----------
   Native browser scrolling (a JS smooth-scroll library felt jittery inside
   embedded frames). In-page anchor links glide via CSS scroll-behavior. */
const lenis = null;
function pauseOffscreen() {
  const hero = $(".hero");
  if (hero) new IntersectionObserver(([e]) => hero.classList.toggle("off", !e.isIntersecting)).observe(hero);
}

/* ---------- reveals + split text ---------- */
function splitText() {
  $$("[data-split]").forEach((el) => {
    let k = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) return frag.append(" ");
            const o = document.createElement("span"); o.className = "wd";
            const i = document.createElement("span"); i.textContent = w; i.style.setProperty("--k", k++);
            o.append(i); frag.append(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("wd")) walk(n);
      });
    };
    walk(el);
    el.classList.add("split");
  });
}
function reveals() {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  $$("[data-reveal], .split").forEach((el) => io.observe(el));
  window.__observe = (el) => io.observe(el);
}

/* ---------- interaction sugar ---------- */
function parallax() {
  const items = $$("[data-depth]");
  if (!items.length || REDUCED || matchMedia("(hover: none)").matches) return;
  let mx = 0, my = 0, cx = 0, cy = 0;
  // only runs while the mouse moves and the hero is on screen; stops when settled
  const host = items[0].closest("section") || document.body;
  let onScreen = true, running = false;
  new IntersectionObserver(([e]) => (onScreen = e.isIntersecting)).observe(host);
  const tick = () => {
    cx += (mx - cx) * 0.08; cy += (my - cy) * 0.08;
    items.forEach((el) => { const d = +el.dataset.depth; el.style.translate = `${(cx * d * -2).toFixed(1)}px ${(cy * d * -2).toFixed(1)}px`; });
    if (Math.abs(mx - cx) + Math.abs(my - cy) > 0.002) requestAnimationFrame(tick); else running = false;
  };
  addEventListener("mousemove", (e) => {
    mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
    if (onScreen && !running) { running = true; requestAnimationFrame(tick); }
  }, { passive: true });
}

const CONFETTI = ["#C9F59A", "#FFE58A", "#FFC2E6", "#BFE0FF", "#DCCBFF", "#FFD0A8", "#F5E23A", "#2F5BFF", "#FF5C9E"];
function burst(x, y, n = 18) {
  if (REDUCED) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i"); p.className = "burst";
    p.style.left = x + "px"; p.style.top = y + "px"; p.style.background = CONFETTI[i % CONFETTI.length];
    if (i % 3 === 0) p.style.borderRadius = "50%";
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 110;
    p.animate([
      { transform: "translate(-50%,-50%) rotate(0)", opacity: 1 },
      { transform: `translate(${Math.cos(a) * v}px, ${Math.sin(a) * v + 60}px) rotate(${Math.random() * 720}deg)`, opacity: 0 },
    ], { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
  }
}
window.burst = burst;

function clicks() {
  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".pill-btn, .dark-btn, .ghost-btn, .fbtn, .mono-btn");
    if (b) {
      const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
      const rp = document.createElement("span"); rp.className = "ripple";
      Object.assign(rp.style, { width: s + "px", height: s + "px", left: e.clientX - r.left - s / 2 + "px", top: e.clientY - r.top - s / 2 + "px" });
      b.appendChild(rp); setTimeout(() => rp.remove(), 650);
    }
    const st = e.target.closest(".stk");
    if (st) {
      burst(e.clientX, e.clientY);
      if (!REDUCED) st.animate([{ rotate: "0deg", scale: 1 }, { rotate: "-18deg", scale: 1.25 }, { rotate: "10deg", scale: .95 }, { rotate: "0deg", scale: 1 }], { duration: 600, easing: "cubic-bezier(.3,1.5,.5,1)" });
    }
  });
}

/* sticker shelf: scatter pack stickers onto any [data-stickers] section */
function sprinkle() {
  $$("[data-stickers]").forEach((sec) => {
    sec.dataset.stickers.split(",").forEach((spec) => {
      const [name, pos, w, r] = spec.trim().split("|");
      const im = new Image(); im.src = STK(name); im.alt = ""; im.className = "stk"; im.draggable = false;
      im.setAttribute("style", `${pos}; width:${w || 110}px; --r:${r || 0}deg`);
      sec.appendChild(im);
    });
  });
}

/* ---------- boot ---------- */
renderNav();
renderFooter();
splitText();
sprinkle();
curtain();
reveals();
parallax();
pauseOffscreen();
clicks();
document.dispatchEvent(new Event("oc:ready"));
