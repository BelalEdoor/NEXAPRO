import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { useContent } from "../context/ContentContext.jsx";
import Logo from "./Logo.jsx";

export default function Footer() {
  const { t, L } = useApp();
  const { contact, social } = useContent();
  const networks = [["facebook", "Facebook"], ["instagram", "Instagram"], ["linkedin", "LinkedIn"], ["x", "X"], ["github", "GitHub"], ["youtube", "YouTube"], ["whatsapp", "WhatsApp"]].filter(([k]) => social[k]);
  const keys = ["home", "about", "services", "team", "projects", "careers", "contact"];
  const paths = ["/", "/about", "/services", "/team", "/projects", "/careers", "/contact"];
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand">
            <Logo size={30} />
            <span>{t.brand}</span>
          </div>
          <p className="muted footer-tag">{t.footer.tagline}</p>
        </div>
        <div>
          <h4>{t.footer.links}</h4>
          <ul className="footer-list">
            {keys.map((k, i) => (
              <li key={k}><Link to={paths[i]}>{t.nav[k]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{t.footer.contact}</h4>
          <ul className="footer-list">
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href={`tel:${contact.phone.replace(/\s/g, "")}`} dir="ltr">{contact.phone}</a></li>
            <li>{L(contact.address)}</li>
            {networks.length > 0 && (
              <li className="social-row">
                {networks.map(([k, label]) => (
                  <a key={k} href={social[k]} target="_blank" rel="noopener noreferrer">{label}</a>
                ))}
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="container footer-bottom muted">
        © {new Date().getFullYear()} {t.brand}. {t.footer.rights}
      </div>
    </footer>
  );
}
