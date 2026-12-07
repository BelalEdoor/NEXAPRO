export default function PageHero({ title, sub }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1>{title}</h1>
        {sub && <p className="lead">{sub}</p>}
      </div>
    </section>
  );
}
