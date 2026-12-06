// AppLayout: wraps every page with the nav, footer, curtain intro and site-wide click effects.
import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";
import Curtain from "./Curtain.jsx";
import useClickEffects from "../hooks/useClickEffects.js";

export default function AppLayout({ children }) {
  useClickEffects();

  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
      <Curtain />
    </>
  );
}
