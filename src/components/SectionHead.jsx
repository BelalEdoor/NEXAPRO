import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function SectionHead({ title, sub, to, toLabel }) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {to && (
        <Link to={to} className="text-link">
          {toLabel}
          <Icon name="arrow" size={18} className="flip" />
        </Link>
      )}
    </div>
  );
}
