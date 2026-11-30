/*
 * INX's hero visual: a live architecture map (brief section 13: "connected nodes forming an
 * architecture"). Channels on the left, one API layer in the middle, systems of record on the right,
 * with gradient pulses travelling along each link. Pure SVG + CSS: no canvas, no JS; the pulses stop
 * under prefers-reduced-motion. An illustration of the kind of system INX designs, not a client's.
 */
const ICON = (id: string) => "/assets/icons/tech/" + id + ".svg";

type Node = { id: string; label: string; sub: string; icon: string; x: number; y: number };

const LEFT: Node[] = [
  { id: "web", label: "Web app", sub: "Customers", icon: "react", x: 14, y: 20 },
  { id: "mobile", label: "Mobile app", sub: "Field teams", icon: "android-icon", x: 14, y: 50 },
  { id: "portal", label: "Partner portal", sub: "Suppliers", icon: "nextjs", x: 14, y: 80 },
];
const RIGHT: Node[] = [
  { id: "sap", label: "SAP", sub: "ERP", icon: "sap", x: 86, y: 14 },
  { id: "crm", label: "Salesforce", sub: "CRM", icon: "salesforce", x: 86, y: 38 },
  { id: "db", label: "PostgreSQL", sub: "App data", icon: "postgres", x: 86, y: 62 },
  { id: "ai", label: "OpenAI", sub: "Documents", icon: "openai", x: 86, y: 86 },
];
const HUB = { x: 50, y: 50 };

/** A gentle S-curve from (x1,y1) to (x2,y2) in the 100x100 box. */
function curve(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export function ArchitectureMap() {
  const links = [
    ...LEFT.map((n, i) => ({ d: curve(n.x + 6, n.y, HUB.x - 9, HUB.y), delay: i * 0.6 })),
    ...RIGHT.map((n, i) => ({ d: curve(HUB.x + 9, HUB.y, n.x - 6, n.y), delay: 0.3 + i * 0.5 })),
  ];
  return (
    <div
      className="archmap"
      role="img"
      aria-label="An architecture map: a web app, a mobile app and a partner portal connect through one API layer to SAP, Salesforce, PostgreSQL and OpenAI."
    >
      <div className="archmap-bar" aria-hidden="true">
        <span className="win-dots">
          <i />
          <i />
          <i />
        </span>
        <span>architecture.v1</span>
        <span className="chip chip-ok ml-auto">Approved</span>
      </div>
      <div className="archmap-stage" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="archmap-links">
          <defs>
            <linearGradient id="am-g" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#00a6ff" />
              <stop offset="0.36" stopColor="#0a33ff" />
              <stop offset="0.68" stopColor="#5a1fff" />
              <stop offset="1" stopColor="#c200f2" />
            </linearGradient>
          </defs>
          {links.map((l, i) => (
            <g key={i}>
              <path d={l.d} className="am-line" vectorEffect="non-scaling-stroke" />
              <path
                d={l.d}
                className="am-pulse"
                pathLength={100}
                vectorEffect="non-scaling-stroke"
                style={{ animationDelay: l.delay + "s" }}
              />
            </g>
          ))}
        </svg>
        {[...LEFT, ...RIGHT].map((n) => (
          <div
            key={n.id}
            className="am-node"
            data-side={n.x < 50 ? "l" : "r"}
            style={{ left: n.x + "%", top: n.y + "%" }}
          >
            <img src={ICON(n.icon)} alt="" width={22} height={22} />
            <span>
              <b>{n.label}</b>
              <small>{n.sub}</small>
            </span>
          </div>
        ))}
        <div className="am-hub" style={{ left: HUB.x + "%", top: HUB.y + "%" }}>
          <span className="am-hub-ring" />
          <b>API layer</b>
          <small>One contract for every channel</small>
        </div>
      </div>
      <div className="archmap-foot" aria-hidden="true">
        <span>
          <b>Risk register</b> up to date
        </span>
        <span>
          <b>Proof of concept</b> ERP sync
        </span>
      </div>
    </div>
  );
}
