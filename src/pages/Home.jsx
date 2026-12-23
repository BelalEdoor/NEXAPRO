import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { useContent } from "../context/ContentContext.jsx";
import NetworkGraph from "../components/NetworkGraph.jsx";
import SectionHead from "../components/SectionHead.jsx";
import ProjectRow from "../components/ProjectRow.jsx";
import Icon from "../components/Icon.jsx";

export default function Home() {
  const { t, L } = useApp();
  const { services, projects, stats, testimonials } = useContent();
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1 className="hero-title">{t.home.title}</h1>
            <p className="lead">{t.home.sub}</p>
            <div className="hero-actions">
              <Link to="/contact" className="btn">{t.home.cta1}</Link>
              <Link to="/projects" className="btn btn-ghost">{t.home.cta2}</Link>
            </div>
          </div>
          <NetworkGraph />
        </div>
        <div className="container">
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.n}>
                <dt dir="ltr">{s.n}</dt>
                <dd>{L(s.label)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title={t.home.servicesTitle} sub={t.home.servicesSub} to="/services" toLabel={t.home.allServices} />
          <ul className="service-list">
            {services.slice(0, 4).map((s) => (
              <li key={s.id}>
                <Icon name={s.icon} size={26} />
                <h3>{L(s.title)}</h3>
                <p className="muted">{L(s.desc)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead title={t.home.projectsTitle} to="/projects" toLabel={t.home.allProjects} />
          <div className="projects-stack">
            {projects.slice(0, 3).map((p, i) => <ProjectRow key={p.id} p={p} reverse={i % 2 === 1} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <h2>{t.home.whyTitle}</h2>
          <ol className="steps">
            {t.home.why.map((w, i) => (
              <li key={i}>
                <h3>{w.t}</h3>
                <p className="muted">{w.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHead title={t.home.testimonialsTitle} />
          <div className="quotes">
            {testimonials.map((q, i) => (
              <blockquote key={i}>
                <p>{L(q.quote)}</p>
                <footer>
                  <strong>{L(q.name)}</strong>
                  <span className="muted">{L(q.role)}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>{t.home.ctaTitle}</h2>
            <p>{t.home.ctaSub}</p>
          </div>
          <Link to="/contact" className="btn btn-light">{t.nav.contact}</Link>
        </div>
      </section>
    </>
  );
}
