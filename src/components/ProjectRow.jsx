import { useApp } from "../context/AppContext.jsx";
import { asset } from "../utils/asset.js";

export default function ProjectRow({ p, reverse }) {
  const { L, t } = useApp();
  return (
    <article className={`project ${reverse ? "reverse" : ""}`}>
      <div className="project-img">
        <img src={asset(p.img)} alt={L(p.title)} loading="lazy" />
      </div>
      <div className="project-body">
        <p className="muted small">{t.projects.filters[p.cat]}</p>
        <h3>{L(p.title)}</h3>
        <p>{L(p.desc)}</p>
        <dl className="meta">
          <div><dt>{t.projects.client}</dt><dd>{L(p.client)}</dd></div>
          <div><dt>{t.projects.year}</dt><dd>{p.year}</dd></div>
        </dl>
        <ul className="tags">
          {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </article>
  );
}