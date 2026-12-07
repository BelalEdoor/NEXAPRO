// رسم شبكة العُقد: الفكرة أن NEXA = نقاط تتصل. الخطوط تُرسم مرة واحدة عند التحميل.
const nodes = [
  { id: "c", x: 260, y: 250, r: 34, main: true },
  { id: "a", x: 90, y: 90, r: 14 },
  { id: "b", x: 430, y: 70, r: 18 },
  { id: "d", x: 470, y: 270, r: 12 },
  { id: "e", x: 360, y: 430, r: 20 },
  { id: "f", x: 120, y: 400, r: 16 },
  { id: "g", x: 50, y: 250, r: 10 },
  { id: "h", x: 260, y: 60, r: 10 },
];
const edges = [["c","a"],["c","b"],["c","d"],["c","e"],["c","f"],["c","g"],["c","h"],["a","h"],["b","d"],["e","f"],["g","f"],["h","b"]];

export default function NetworkGraph() {
  const by = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <svg className="graph" viewBox="0 0 520 500" role="img" aria-label="Network graph">
      {edges.map(([s, t], i) => (
        <line
          key={i}
          x1={by[s].x} y1={by[s].y} x2={by[t].x} y2={by[t].y}
          className="graph-edge"
          style={{ animationDelay: `${0.15 + i * 0.08}s` }}
        />
      ))}
      {nodes.map((n, i) => (
        <g key={n.id} className="graph-node" style={{ animationDelay: `${0.5 + i * 0.07}s` }}>
          <circle cx={n.x} cy={n.y} r={n.r} className={n.main ? "node-main" : "node"} />
          {n.main && (
            <path
              d={`M${n.x - 11} ${n.y + 12}V${n.y - 12}l22 24V${n.y - 12}`}
              fill="none" stroke="var(--brand-ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
            />
          )}
        </g>
      ))}
      <circle cx="430" cy="70" r="6" className="node-sun" />
    </svg>
  );
}
