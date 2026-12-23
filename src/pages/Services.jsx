import { useApp } from "../context/AppContext.jsx";
import { useContent } from "../context/ContentContext.jsx";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";

export default function Services() {
  const { t, L } = useApp();
  const { services } = useContent();
  const s = t.services;
  return (
    <>
      <PageHero title={s.title} sub={s.sub} />
      <section className="section">
        <div className="container">
          <ul className="service-rows">
            {services.map((x) => (
              <li key={x.id}>
                <Icon name={x.icon} size={30} />
                <h3>{L(x.title)}</h3>
                <p className="muted">{L(x.desc)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="mb">{s.processTitle}</h2>
          <ol className="process">
            {s.process.map((p, i) => (
              <li key={i}>
                <h3>{p.t}</h3>
                <p className="muted">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
