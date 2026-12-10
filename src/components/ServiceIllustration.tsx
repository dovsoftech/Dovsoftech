/**
 * Illustrations originales des six services (SVG, sans licence à créditer).
 * Même palette que l'ouverture 3D : bleu nuit, vert, or. Elles sont remplacées
 * automatiquement par une vraie photo si `public/images/services/<slug>.jpg` existe.
 */

const G = "#4ade9a";
const GOLD = "#f5b82e";
const INK = "#0a2140";
const PANEL = "#0f2d52";
const LINE = "#2b5a86";
const MUTED = "#6f93b8";

function Frame({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b2d4a" />
          <stop offset="1" stopColor="#071a33" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor={G} stopOpacity="0.28" />
          <stop offset="1" stopColor={G} stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-${id}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke={LINE} strokeOpacity="0.22" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill={`url(#bg-${id})`} />
      <rect width="640" height="400" fill={`url(#grid-${id})`} />
      <rect width="640" height="400" fill={`url(#glow-${id})`} />
      {children}
    </svg>
  );
}

/** Lignes de texte factices. */
function Lines({
  x,
  y,
  widths,
  color = MUTED,
  gap = 12,
  h = 5,
}: {
  x: number;
  y: number;
  widths: number[];
  color?: string;
  gap?: number;
  h?: number;
}) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={color} opacity={0.75} />
      ))}
    </>
  );
}

function Dev() {
  return (
    <Frame id="dev">
      {/* Fenêtre de navigateur */}
      <g>
        <rect x="70" y="62" width="380" height="250" rx="12" fill={INK} stroke={LINE} />
        <path d="M70 90h380" stroke={LINE} />
        <circle cx="90" cy="76" r="4" fill="#ff6b5e" />
        <circle cx="105" cy="76" r="4" fill={GOLD} />
        <circle cx="120" cy="76" r="4" fill={G} />
        <rect x="145" y="69" width="200" height="14" rx="7" fill={PANEL} />
        <rect x="88" y="104" width="344" height="22" rx="6" fill={PANEL} />
        <rect x="98" y="111" width="44" height="8" rx="4" fill={G} />
        <Lines x={296} y={112} widths={[26, 26, 26]} gap={0} />
        <rect x="88" y="138" width="344" height="86" rx="8" fill={PANEL} />
        <Lines x={106} y={156} widths={[150, 110]} color="#e8f3ff" gap={16} h={8} />
        <Lines x={106} y={192} widths={[170]} />
        <rect x="318" y="150" width="94" height="62" rx="8" fill={G} opacity="0.22" />
        <path d="M330 200l22-26 16 14 20-30 14 20" fill="none" stroke={G} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="88" y="236" width="104" height="60" rx="8" fill={PANEL} />
        <rect x="204" y="236" width="104" height="60" rx="8" fill={PANEL} />
        <rect x="320" y="236" width="112" height="60" rx="8" fill={PANEL} />
        <Lines x={100} y={250} widths={[50, 76, 40]} gap={12} />
        <Lines x={216} y={250} widths={[56, 70, 44]} gap={12} />
        <Lines x={332} y={250} widths={[48, 80, 52]} gap={12} />
      </g>
      {/* Téléphone */}
      <g>
        <rect x="438" y="104" width="132" height="244" rx="22" fill={INK} stroke={G} strokeOpacity="0.7" strokeWidth="2" />
        <rect x="486" y="112" width="36" height="6" rx="3" fill={LINE} />
        <rect x="452" y="132" width="104" height="58" rx="10" fill={G} opacity="0.2" />
        <Lines x={462} y={146} widths={[70, 48]} color="#e8f3ff" gap={14} h={7} />
        <rect x="452" y="202" width="48" height="48" rx="10" fill={PANEL} />
        <rect x="508" y="202" width="48" height="48" rx="10" fill={PANEL} />
        <circle cx="476" cy="226" r="9" fill={GOLD} opacity="0.9" />
        <path d="M518 236l10-14 8 8 10-16" fill="none" stroke={G} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="452" y="262" width="104" height="38" rx="10" fill={PANEL} />
        <rect x="452" y="310" width="104" height="26" rx="13" fill={G} />
        <rect x="486" y="320" width="36" height="6" rx="3" fill={INK} />
      </g>
      {/* Extrait de code */}
      <g>
        <rect x="30" y="238" width="150" height="104" rx="10" fill="#06142a" stroke={LINE} />
        <Lines x={46} y={254} widths={[44]} color={G} gap={0} />
        <Lines x={60} y={268} widths={[70]} color="#e8f3ff" gap={0} />
        <Lines x={60} y={282} widths={[48]} color={GOLD} gap={0} />
        <Lines x={74} y={296} widths={[64]} color="#e8f3ff" gap={0} />
        <Lines x={60} y={310} widths={[36]} color={G} gap={0} />
        <Lines x={46} y={324} widths={[20]} color={G} gap={0} />
      </g>
    </Frame>
  );
}

function Maintenance() {
  return (
    <Frame id="maint">
      {/* Ordinateur portable */}
      <path d="M150 292h340l24 34H126Z" fill={PANEL} stroke={LINE} />
      <rect x="318" y="302" width="64" height="6" rx="3" fill={LINE} />
      <rect x="170" y="86" width="300" height="206" rx="12" fill={INK} stroke={LINE} strokeWidth="2" />
      <rect x="184" y="100" width="272" height="178" rx="6" fill="#06142a" />
      {/* Jauge de santé */}
      <circle cx="270" cy="170" r="42" fill="none" stroke={PANEL} strokeWidth="12" />
      <path d="M270 128a42 42 0 1 1-36.4 21" fill="none" stroke={G} strokeWidth="12" strokeLinecap="round" />
      <path d="M254 171l12 12 22-26" fill="none" stroke="#e8f3ff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Liste de contrôles */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx="346" cy={132 + i * 28} r="7" fill={i === 3 ? GOLD : G} opacity={i === 3 ? 0.9 : 1} />
          <path d={`M342.5 ${132 + i * 28}l2.6 2.6 5-6`} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="362" y={129 + i * 28} width={[74, 58, 66, 48][i]} height="6" rx="3" fill={MUTED} opacity="0.8" />
        </g>
      ))}
      <rect x="206" y="236" width="228" height="14" rx="7" fill={PANEL} />
      <rect x="206" y="236" width="160" height="14" rx="7" fill={G} />
      {/* Clé et engrenage */}
      <g transform="translate(520 120) rotate(35)">
        <rect x="-7" y="-10" width="14" height="150" rx="7" fill={LINE} />
        <circle cx="0" cy="-26" r="22" fill={LINE} />
        <rect x="-10" y="-62" width="20" height="30" rx="4" fill="#0b2d4a" />
      </g>
      <g transform="translate(96 150)">
        <circle r="32" fill="none" stroke={GOLD} strokeWidth="8" />
        <circle r="10" fill={GOLD} />
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x="-6" y="-46" width="12" height="16" rx="3" fill={GOLD} transform={`rotate(${i * 45})`} />
        ))}
      </g>
      <g transform="translate(560 300)" fill="none" stroke={G} strokeWidth="3" opacity="0.8">
        <rect x="-26" y="-18" width="52" height="36" rx="5" />
        <path d="M-14-18v-8M0-18v-8M14-18v-8M-14 18v8M0 18v8M14 18v8" />
        <rect x="-10" y="-8" width="20" height="16" rx="2" fill={G} fillOpacity="0.3" />
      </g>
    </Frame>
  );
}

function Network() {
  const nodes = [
    { x: 130, y: 120, label: "pc" },
    { x: 130, y: 290, label: "phone" },
    { x: 510, y: 110, label: "server" },
    { x: 510, y: 290, label: "printer" },
  ];
  return (
    <Frame id="net">
      {nodes.map((n) => (
        <path key={n.label} d={`M320 200L${n.x} ${n.y}`} stroke={G} strokeWidth="2.5" strokeDasharray="6 7" opacity="0.8" />
      ))}
      {/* Routeur au centre */}
      <g>
        <circle cx="320" cy="200" r="64" fill={G} opacity="0.1" />
        <rect x="264" y="180" width="112" height="44" rx="10" fill={INK} stroke={G} strokeWidth="2" />
        <circle cx="284" cy="202" r="4" fill={G} />
        <circle cx="300" cy="202" r="4" fill={GOLD} />
        <circle cx="316" cy="202" r="4" fill={G} />
        <rect x="334" y="198" width="30" height="8" rx="4" fill={PANEL} />
        <path d="M280 180l-14-40M360 180l14-40" stroke={G} strokeWidth="4" strokeLinecap="round" />
        <path d="M296 132a30 30 0 0 1 48 0M284 118a48 48 0 0 1 72 0" fill="none" stroke={G} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      </g>
      {/* Ordinateur */}
      <g transform="translate(130 120)">
        <rect x="-44" y="-30" width="88" height="58" rx="7" fill={INK} stroke={LINE} strokeWidth="2" />
        <rect x="-36" y="-22" width="72" height="42" rx="3" fill={PANEL} />
        <path d="M-52 38h104l-8 10h-88Z" fill={PANEL} stroke={LINE} />
      </g>
      {/* Téléphone */}
      <g transform="translate(130 290)">
        <rect x="-24" y="-44" width="48" height="88" rx="9" fill={INK} stroke={LINE} strokeWidth="2" />
        <rect x="-18" y="-34" width="36" height="62" rx="3" fill={PANEL} />
        <circle cy="35" r="3" fill={LINE} />
      </g>
      {/* Serveur */}
      <g transform="translate(510 110)">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="-46" y={-40 + i * 28} width="92" height="22" rx="5" fill={INK} stroke={LINE} strokeWidth="2" />
            <circle cx="-32" cy={-29 + i * 28} r="3.5" fill={i === 1 ? GOLD : G} />
            <rect x="-18" y={-32 + i * 28} width="48" height="5" rx="2.5" fill={PANEL} />
          </g>
        ))}
      </g>
      {/* Imprimante */}
      <g transform="translate(510 290)">
        <rect x="-44" y="-12" width="88" height="42" rx="8" fill={INK} stroke={LINE} strokeWidth="2" />
        <rect x="-26" y="-36" width="52" height="26" rx="3" fill={PANEL} stroke={LINE} />
        <rect x="-26" y="14" width="52" height="24" rx="3" fill="#e8f3ff" opacity="0.85" />
        <circle cx="32" cy="2" r="3" fill={G} />
      </g>
      {/* Paquets de données */}
      {[
        [225, 160],
        [225, 245],
        [415, 155],
        [415, 245],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill={GOLD} />
      ))}
    </Frame>
  );
}

function Cctv() {
  return (
    <Frame id="cctv">
      {/* Caméra sur support mural */}
      <g>
        <rect x="40" y="60" width="26" height="150" rx="4" fill={PANEL} stroke={LINE} />
        <rect x="66" y="92" width="60" height="12" rx="4" fill={LINE} />
        <g transform="translate(126 74) rotate(18)">
          <rect x="0" y="0" width="112" height="44" rx="14" fill={INK} stroke={G} strokeWidth="2" />
          <rect x="82" y="6" width="26" height="32" rx="8" fill="#06142a" stroke={LINE} />
          <circle cx="95" cy="22" r="8" fill={G} opacity="0.85" />
          <circle cx="95" cy="22" r="3" fill="#e8f3ff" />
          <circle cx="14" cy="22" r="3.5" fill="#ff6b5e" />
        </g>
        <path d="M232 120L360 70v170Z" fill={G} opacity="0.1" />
        <path d="M232 120L360 70M232 120L360 240" stroke={G} strokeOpacity="0.5" strokeDasharray="5 6" />
      </g>
      {/* Moniteur avec grille de flux */}
      <g>
        <rect x="270" y="110" width="320" height="214" rx="12" fill={INK} stroke={LINE} strokeWidth="2" />
        <rect x="282" y="122" width="296" height="176" rx="5" fill="#06142a" />
        {[0, 1, 2, 3].map((i) => {
          const x = 290 + (i % 2) * 144;
          const y = 130 + Math.floor(i / 2) * 82;
          return (
            <g key={i}>
              <rect x={x} y={y} width="136" height="74" rx="4" fill={PANEL} />
              <path d={`M${x} ${y + 56}h136`} stroke={LINE} strokeOpacity="0.8" />
              <path d={`M${x + 20} ${y + 56}v-${14 + (i % 3) * 8}h22v${14 + (i % 3) * 8}M${x + 70} ${y + 56}v-${26 - (i % 2) * 8}h30v${26 - (i % 2) * 8}`} fill="none" stroke={MUTED} strokeWidth="2" />
              <circle cx={x + 10} cy={y + 10} r="3.5" fill={i === 1 ? GOLD : "#ff6b5e"} />
              <rect x={x + 80} y={y + 7} width="48" height="6" rx="3" fill={MUTED} opacity="0.7" />
            </g>
          );
        })}
        <rect x="396" y="324" width="68" height="22" fill={LINE} />
        <rect x="360" y="344" width="140" height="10" rx="5" fill={LINE} />
      </g>
      {/* Notification sur mobile */}
      <g transform="translate(60 262)">
        <rect width="150" height="64" rx="14" fill={INK} stroke={G} strokeOpacity="0.8" strokeWidth="2" />
        <circle cx="30" cy="32" r="14" fill={G} opacity="0.2" />
        <circle cx="30" cy="32" r="6" fill={G} />
        <Lines x={56} y={22} widths={[72, 52]} color="#e8f3ff" gap={14} h={6} />
      </g>
    </Frame>
  );
}

function Training() {
  return (
    <Frame id="train">
      {/* Tableau de présentation */}
      <rect x="150" y="48" width="340" height="190" rx="10" fill={INK} stroke={LINE} strokeWidth="2" />
      <Lines x={174} y={72} widths={[150, 96]} color="#e8f3ff" gap={16} h={8} />
      {[0, 1, 2, 3, 4].map((i) => {
        const hgt = [40, 66, 54, 92, 78][i];
        return <rect key={i} x={190 + i * 44} y={212 - hgt} width="28" height={hgt} rx="5" fill={i === 3 ? GOLD : G} opacity={i === 3 ? 0.95 : 0.8} />;
      })}
      <path d="M180 212h290" stroke={LINE} />
      <path d="M380 96l42 0m-42 16h64" stroke={MUTED} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      <path d="M320 238v32M270 270h100" stroke={LINE} strokeWidth="4" strokeLinecap="round" />
      {/* Postes des participants */}
      {[70, 250, 430].map((x, i) => (
        <g key={x} transform={`translate(${x} 292)`}>
          <rect x="0" y="0" width="140" height="82" rx="8" fill={INK} stroke={LINE} strokeWidth="2" />
          <rect x="10" y="10" width="120" height="50" rx="3" fill={PANEL} />
          <Lines x={20} y={20} widths={[60 - i * 6, 84, 44]} gap={11} color={i === 1 ? G : MUTED} />
          <circle cx="70" cy="72" r="3" fill={LINE} />
        </g>
      ))}
      {/* Diplôme / progression */}
      <g transform="translate(66 80)">
        <circle r="36" fill={G} opacity="0.12" />
        <path d="M-26 -2l26-14 26 14-26 14Z" fill={GOLD} />
        <path d="M-14 6v14c8 8 20 8 28 0V6" fill="none" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
        <path d="M26 -2v22" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="translate(574 96)" fill="none" stroke={G} strokeWidth="3" strokeLinecap="round">
        <circle r="26" opacity="0.35" />
        <path d="M-12 2l9 9 17-20" />
      </g>
    </Frame>
  );
}

function Hardware() {
  return (
    <Frame id="hw">
      {/* Écran */}
      <g>
        <rect x="68" y="62" width="250" height="160" rx="10" fill={INK} stroke={LINE} strokeWidth="2" />
        <rect x="80" y="74" width="226" height="130" rx="4" fill={PANEL} />
        <Lines x={96} y={92} widths={[110, 70]} color="#e8f3ff" gap={14} h={7} />
        <rect x="96" y="128" width="64" height="54" rx="6" fill={G} opacity="0.25" />
        <rect x="170" y="128" width="64" height="54" rx="6" fill={GOLD} opacity="0.3" />
        <rect x="244" y="128" width="46" height="54" rx="6" fill={MUTED} opacity="0.3" />
        <path d="M176 222v34M138 256h76" stroke={LINE} strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* Ordinateur portable */}
      <g transform="translate(350 120)">
        <rect x="0" y="0" width="190" height="118" rx="8" fill={INK} stroke={LINE} strokeWidth="2" />
        <rect x="10" y="10" width="170" height="98" rx="3" fill={PANEL} />
        <path d="M80 70l20-24 16 12 20-26" fill="none" stroke={G} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-12 118h214l-14 22H2Z" fill={PANEL} stroke={LINE} />
      </g>
      {/* Routeur */}
      <g transform="translate(86 292)">
        <rect x="0" y="22" width="150" height="40" rx="9" fill={INK} stroke={G} strokeWidth="2" />
        <circle cx="22" cy="42" r="4" fill={G} />
        <circle cx="38" cy="42" r="4" fill={GOLD} />
        <circle cx="54" cy="42" r="4" fill={G} />
        <path d="M30 22L18 -8M120 22l12-30" stroke={G} strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* Carton et onduleur */}
      <g transform="translate(284 276)">
        <path d="M0 24l56-24 56 24v70l-56 24-56-24Z" fill={PANEL} stroke={LINE} strokeWidth="2" />
        <path d="M0 24l56 24 56-24M56 48v70" fill="none" stroke={LINE} strokeWidth="2" />
        <rect x="68" y="58" width="32" height="20" rx="3" fill={GOLD} opacity="0.9" />
      </g>
      <g transform="translate(450 290)">
        <rect x="0" y="0" width="100" height="72" rx="9" fill={INK} stroke={LINE} strokeWidth="2" />
        <rect x="12" y="14" width="46" height="12" rx="3" fill={PANEL} />
        <circle cx="76" cy="22" r="7" fill={G} />
        <path d="M24 50h52" stroke={LINE} strokeWidth="5" strokeLinecap="round" />
        <path d="M60 36l-8 14h12l-8 14" fill="none" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Étiquette prix */}
      <g transform="translate(560 80) rotate(12)">
        <path d="M0 0h50l16 16-16 16H0Z" fill={GOLD} />
        <circle cx="10" cy="16" r="4" fill={INK} />
      </g>
    </Frame>
  );
}

const map: Record<string, () => React.ReactElement> = {
  "developpement-web-mobile": Dev,
  "maintenance-depannage": Maintenance,
  reseaux: Network,
  videosurveillance: Cctv,
  formation: Training,
  "vente-materiel": Hardware,
};

export default function ServiceIllustration({ slug }: { slug: string }) {
  const Art = map[slug];
  return Art ? <Art /> : null;
}
