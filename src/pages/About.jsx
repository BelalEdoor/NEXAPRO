import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { useContent } from "../context/ContentContext.jsx";
import Img from "../components/Img.jsx";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";

export default function About() {
  const { t, L } = useApp();
  const { timeline, stats, images } = useContent();
  const a = t.about;
  return (
    <>
      <PageHero title={a.title} sub={a.sub} />

      <section className="section">
        <div className="container two-col">
          <div className="photo-pair">
            <Img src={images.about1 || "/images/about/office-1.svg"} alt="" className="photo-lg" />
            <Img src={images.about2 || "/images/about/office-2.svg"} alt="" className="photo-sm" />
          </div>
          <div>
            <h2>{a.storyTitle}</h2>
            {a.story.map((p, i) => <p key={i} className="prose">{p}</p>)}
            <Link to="/team" className="text-link">
              {a.teamCta}
              <Icon name="arrow" size={18} className="flip" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container mv">
          <div>
            <h2>{a.missionTitle}</h2>
            <p className="big">{a.mission}</p>
          </div>
          <div>
            <h2>{a.visionTitle}</h2>
            <p className="big">{a.vision}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="mb">{a.valuesTitle}</h2>
          <ul className="values">
            {a.values.map((v) => (
              <li key={v.t}>
                <h3>{v.t}</h3>
                <p className="muted">{v.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="mb">{a.timelineTitle}</h2>
          <ol className="timeline">
            {timeline.map((e) => (
              <li key={e.year}>
                <span className="year" dir="ltr">{e.year}</span>
                <p>{L(e)}</p>
              </li>
            ))}
          </ol>
          <dl className="stats stats-flat">
            {stats.map((s) => (
              <div key={s.n}>
                <dt dir="ltr">{s.n}</dt>
                <dd>{L(s.label)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}