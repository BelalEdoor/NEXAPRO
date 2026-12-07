import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Icon from "./Icon.jsx";
import Logo from "./Logo.jsx";

const links = [
  ["/", "home"],
  ["/about", "about"],
  ["/services", "services"],
  ["/team", "team"],
  ["/projects", "projects"],
  ["/careers", "careers"],
];

export default function Navbar() {
  const { t, theme, toggleTheme, toggleLang } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label={t.brand}>
          <Logo />
          <span>{t.brand}</span>
        </Link>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main">
          {links.map(([to, key]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
              {t.nav[key]}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-sm nav-cta">{t.nav.contact}</Link>
        </nav>

        <div className="nav-tools">
          <button className="icon-btn" onClick={toggleLang} aria-label={t.ui.lang} title={t.ui.lang}>
            <Icon name="globe" />
            <span className="lang-label">{t.ui.lang}</span>
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label={t.ui.theme} title={theme === "dark" ? t.ui.light : t.ui.dark}>
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label={t.ui.menu} aria-expanded={open}>
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}