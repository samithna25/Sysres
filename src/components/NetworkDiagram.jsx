// SDN topology: a controller (control plane, dashed) steering switches (data plane, solid).
// One packet travels along the highlighted forwarding path.
const switches = { s1: [190, 190], s2: [410, 190], s3: [100, 330], s4: [300, 330], s5: [500, 330] }
const links = [['s1', 's2'], ['s1', 's3'], ['s1', 's4'], ['s2', 's4'], ['s2', 's5']]
const path = 'M100 330 L190 190 L410 190 L500 330'

function Switch({ x, y }) {
  return (
    <g>
      <rect x={x - 22} y={y - 16} width="44" height="32" rx="6" fill="#fff" stroke="#17335c" strokeWidth="1.5" />
      <path d={`M${x - 11} ${y - 4} h22 m-5 -5 l5 5 -5 5 M${x + 11} ${y + 6} h-22 m5 -5 l-5 5 5 5`} fill="none" stroke="#2f6fdb" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

export default function NetworkDiagram() {
  return (
    <svg viewBox="0 0 600 420" role="img" aria-label="Diagram of an SDN controller managing five switches, with a packet following a forwarding path" className="h-auto w-full">
      <defs>
        <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" fill="none" stroke="#fff" strokeOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="600" height="420" rx="14" fill="#0b1f3a" />
      <rect width="600" height="420" rx="14" fill="url(#grid)" />

      {Object.values(switches).map(([x, y], i) => (
        <line key={i} x1="300" y1="70" x2={x} y2={y} stroke="#8fb4ee" strokeOpacity="0.45" strokeDasharray="4 5" />
      ))}
      {links.map(([a, b]) => (
        <line key={a + b} x1={switches[a][0]} y1={switches[a][1]} x2={switches[b][0]} y2={switches[b][1]} stroke="#4a6a9a" strokeWidth="2" />
      ))}
      <path d={path} fill="none" stroke="#6ea2f5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <g>
        <rect x="240" y="38" width="120" height="44" rx="8" fill="#2f6fdb" />
        <text x="300" y="65" textAnchor="middle" fontSize="14" fontWeight="600" fill="#fff">Controller</text>
      </g>
      {Object.values(switches).map(([x, y], i) => <Switch key={i} x={x} y={y} />)}

      {[100, 300, 500].map((x) => (
        <g key={x}>
          <line x1={x} y1="346" x2={x} y2="378" stroke="#4a6a9a" strokeWidth="2" />
          <circle cx={x} cy="388" r="8" fill="#eaf2fb" />
        </g>
      ))}

      <circle className="packet" r="6" fill="#fff">
        <animateMotion dur="4s" repeatCount="indefinite" path={path} />
      </circle>

      <text x="24" y="36" fontSize="12" fill="#a9c3ec">Control plane (dashed)</text>
      <text x="24" y="54" fontSize="12" fill="#a9c3ec">Data plane (solid)</text>
    </svg>
  )
}
