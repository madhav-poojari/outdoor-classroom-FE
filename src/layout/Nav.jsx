// Nav: the top bar (logo, page links, WhatsApp, "Find an Experience") and the full-screen mobile menu.
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Logo from "../components/common/Logo.jsx";
import { REDUCED_MOTION } from "../utils/motion.js";

// Links with "#" are pages that don't exist yet.
const NAV_LINKS = [
  { label: "Experiences", href: "/programs" },
  { label: "Schools", href: "/schools" },
  { label: "Corporates", href: "#" },
  { label: "Curated", href: "#" },
  { label: "Calendar", href: "/calendar" },
  { label: "Photo Journal", href: "/journal" },
  { label: "About", href: "#" },
];

const WHATSAPP_URL = "https://wa.me/918501801995";

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef(null);
  const { pathname } = useLocation();
  // an event belongs to Experiences, an album to the Photo Journal
  const currentPage = pathname === "/event" ? "/programs" : pathname.startsWith("/journal") ? "/journal" : pathname;

  // Solid bar once the page has scrolled a little.
  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: lock the page (CSS uses body.menu-open) and slide the links in.
  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    if (isMenuOpen && !REDUCED_MOTION) {
      menuRef.current.querySelectorAll("a").forEach((link, index) => {
        link.animate(
          [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
          { duration: 500, delay: index * 40, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }
        );
      });
    }
  }, [isMenuOpen]);

  return (
    <>
      <header className={isScrolled ? "nav scrolled" : "nav"}>
        <a className="logo" href="/" aria-label="Outdoor Classroom home">
          <Logo />
          <span>Outdoor<br />Classroom</span>
        </a>

        <nav className="nav__links glass" aria-label="Main">
          {NAV_LINKS.map((link) => (
            // aria-current marks the page you're on; the CSS highlights it
            <a key={link.label} href={link.href} aria-current={link.href === currentPage ? "page" : undefined}>{link.label}</a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="icon-btn glass" href={WHATSAPP_URL} aria-label="Chat on WhatsApp" data-cursor="Say hi">
            <WhatsAppIcon />
          </a>
          <a className="pill-btn magnetic" href="/calendar">Find an Experience</a>
          <button
            className="menu-btn glass"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span><span></span>
          </button>
        </div>
      </header>

      {/* Mobile menu: clicking any link closes it */}
      <div className="mmenu" hidden={!isMenuOpen} ref={menuRef} onClick={() => setIsMenuOpen(false)}>
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href}>{link.label}</a>
        ))}
        <a href="#footer">Contact</a>
      </div>
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}
