import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import { useContent } from "../context/ContentContext.jsx";
import PageHero from "../components/PageHero.jsx";
import ProjectRow from "../components/ProjectRow.jsx";

const cats = ["all", "web", "mobile", "ai", "iot"];

export default function Projects() {
  const { t } = useApp();
  const { projects } = useContent();
  const [cat, setCat] = useState("all");
  const list = cat === "all" ? projects : projects.filter((p) => p.cat === cat);
  return (
    <>
      <PageHero title={t.projects.title} sub={t.projects.sub} />
      <section className="section">
        <div className="container">
          <div className="filters" role="tablist">
            {cats.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "chip on" : "chip"} onClick={() => setCat(c)}>
                {t.projects.filters[c]}
              </button>
            ))}
          </div>
          <div className="projects-stack">
            {list.length === 0 && <p className="muted">{t.projects.empty}</p>}
            {list.map((p, i) => <ProjectRow key={p.id} p={p} reverse={i % 2 === 1} />)}
          </div>
        </div>
      </section>
    </>
  );
}
