import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function NotFound() {
  const { t } = useApp();
  return (
    <section className="page-hero">
      <div className="container">
        <p className="big-404" dir="ltr">404</p>
        <h1>{t.notFound.title}</h1>
        <p className="lead">{t.notFound.sub}</p>
        <Link to="/" className="btn">{t.notFound.back}</Link>
      </div>
    </section>
  );
}
