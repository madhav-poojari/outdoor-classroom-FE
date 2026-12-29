// AdminLayout: the top bar of the staff area (section links, who is logged in, log out).
import { NavLink } from "react-router-dom";
import Logo from "../../../components/common/Logo.jsx";

export default function AdminLayout({ email, onLogout, children }) {
  return (
    <>
      <header className="adm-bar">
        <a className="logo adm-logo" href="/" aria-label="Outdoor Classroom website">
          <Logo />
          <span>Outdoor<br />Classroom</span>
        </a>
        <nav aria-label="Admin">
          <NavLink to="/admin/calendar">Calendar</NavLink>
          <NavLink to="/admin/journal">Photo journal</NavLink>
        </nav>
        <span className="adm-who">{email}</span>
        <button type="button" className="ghost-btn" onClick={onLogout}>Log out</button>
      </header>
      <main className="wrap adm-main">{children}</main>
    </>
  );
}
