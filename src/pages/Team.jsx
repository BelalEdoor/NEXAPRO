import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { useContent } from "../context/ContentContext.jsx";
import Img from "../components/Img.jsx";
import PageHero from "../components/PageHero.jsx";

export default function Team() {
  const { t, L } = useApp();
  const { team } = useContent();
  return (
    <>
      <PageHero title={t.team.title} sub={t.team.sub} />
      <section className="section">
        <div className="container">
          <ul className="team-grid">
            {team.map((m) => (
              <li key={m.id} className="member">
                <div className="member-photo">
                  <Img src={m.img} alt={L(m.name)} loading="lazy" />
                  <p className="member-bio">{L(m.bio)}</p>
                </div>
                <h3>{L(m.name)}</h3>
                <p className="muted">{L(m.role)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="cta-band">
        <div className="container cta-inner">
          <h2>{t.team.join}</h2>
          <Link to="/careers" className="btn btn-light">{t.team.joinCta}</Link>
        </div>
      </section>
    </>
  );
}