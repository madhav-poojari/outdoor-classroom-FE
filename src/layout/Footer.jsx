// Footer: the bento of contact / explore / social tiles, the big wordmark and the bottom bar.
import useSecretClicks from "../hooks/useSecretClicks.js";
import Logo from "../components/common/Logo.jsx";
import Sticker from "../components/common/Sticker.jsx";

// Links with "#" are pages that don't exist yet.
const EXPLORE_LINKS = [
  { label: "Experiences", href: "/programs" },
  { label: "Calendar", href: "/calendar" },
  { label: "Photo Journal", href: "/journal" },
  { label: "Curated", href: "#" },
];

const AUDIENCE_LINKS = [
  { label: "Schools", href: "/schools" },
  { label: "Corporates", href: "#" },
  { label: "Families", href: "/programs#flagship" },
  { label: "Educators", href: "/programs#flagship" },
];

export default function Footer() {
  const openStaffArea = useSecretClicks(() => window.location.assign("/admin"));
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        <div className="fbento">
          <div className="ftile ftile--cta">
            <span className="kicker">Ready when you are</span>
            <p className="fcta__title">Go <span className="hl">outside.</span><br />We’ll handle the rest.</p>
            <div className="fcta__btns">
              <a className="pill-btn magnetic" href="/calendar">Find an experience →</a>
              <a className="ghost-btn" href="https://wa.me/918501801995">Chat on WhatsApp</a>
            </div>
            <Sticker name="no-wifi-better-connection" rotate={10} style={{ width: 118, right: 26, top: -30 }} />
          </div>

          <nav className="ftile ftile--green" aria-label="Explore">
            <span className="kicker">Explore</span>
            {EXPLORE_LINKS.map((link) => (
              <a key={link.label} href={link.href}>{link.label} <ArrowIcon /></a>
            ))}
          </nav>

          <nav className="ftile ftile--yellow" aria-label="Who it's for">
            <span className="kicker">Who it’s for</span>
            {AUDIENCE_LINKS.map((link) => (
              <a key={link.label} href={link.href}>{link.label} <ArrowIcon /></a>
            ))}
          </nav>

          <div className="ftile ftile--blue">
            <span className="kicker">Say hello</span>
            <p className="fbig"><a href="tel:+918501801995">+91 85018 01995</a></p>
            <p className="fmail"><a href="mailto:info.outdoorclassroom@gmail.com">info.outdoorclassroom@gmail.com</a></p>
            <p className="fsmall">Flat 402, Harmony Heavens, West Marredpally, Secunderabad, Hyderabad</p>
          </div>

          <div className="ftile ftile--paper">
            <span className="kicker">Follow the trail</span>
            <div className="fsocial">
              <a className="torn" style={{ background: "#FF5C9E", color: "#fff" }} href="https://www.instagram.com/outdoorclassroom.in">Instagram</a>
              <a className="torn" style={{ background: "#2FC26B", color: "#fff" }} href="https://wa.me/918501801995">WhatsApp</a>
            </div>
            <p className="hand" style={{ fontSize: 22, margin: "14px 0 0" }}>muddy shoes, happy hearts — since 2014</p>
            {/* secret door for staff: 5 quick clicks. The login page is what protects the admin. */}
            <Sticker name="mud-approved" rotate={-8} style={{ width: 96, right: 14, bottom: 12 }} onClick={openStaffArea} />
          </div>
        </div>

        <a className="fword" href="/" aria-label="Outdoor Classroom home">
          <span className="fword__mark"><Logo /></span>
          <span>Outdoor Classroom</span>
        </a>

        <div className="fbar">
          <p>© {year} Outdoor Classroom. Learning beyond the classroom.</p>
          <p className="fbar__links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
            <a href="#">Refunds &amp; Cancellations</a>
            <a href="#top">Back to top ↑</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
