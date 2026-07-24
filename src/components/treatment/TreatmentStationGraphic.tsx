import { cn } from '@/lib/cn';

/**
 * Inline, layered technical cross-section of the wastewater treatment station.
 * Geometry + element IDs are preserved from the source SVG so GSAP can target
 * each subsystem individually. Text is corrected Macedonian. Styles are scoped
 * with a `ts-` prefix so they cannot leak to the rest of the page.
 *
 * Groups that the scroll timeline reveals start hidden (opacity 0); the intro
 * therefore shows only the shell on the ground. Under reduced motion the hook
 * makes every group visible for a complete static cross-section.
 */
const STYLES = `
  #ts-svg .ts-title { font: 700 46px Arial, Helvetica, sans-serif; letter-spacing: 1px; fill:#0d2038; }
  #ts-svg .ts-subtitle-line { stroke:#587b2a; stroke-width:4; }
  #ts-svg .ts-outline { stroke:#356b45; stroke-width:3; }
  #ts-svg .ts-thin { stroke:#52606c; stroke-width:2; fill:none; }
  #ts-svg .ts-dim { stroke:#2f4050; stroke-width:2; fill:none; marker-start:url(#ts-arrow); marker-end:url(#ts-arrow); }
  #ts-svg .ts-guide { stroke:#7c8791; stroke-width:1.5; stroke-dasharray:7 7; fill:none; }
  #ts-svg .ts-label { font: 700 23px Arial, Helvetica, sans-serif; fill:#13243a; }
  #ts-svg .ts-small { font: 600 16px Arial, Helvetica, sans-serif; fill:#23364a; }
  #ts-svg .ts-legend { font: 600 15px Arial, Helvetica, sans-serif; fill:#223344; }
  #ts-svg .ts-callout-line { stroke:#62707c; stroke-width:1.8; fill:none; }
  #ts-svg .ts-callout-circle { fill:#fff; stroke:#6b8d39; stroke-width:2; }
  #ts-svg .ts-callout-num { font:700 16px Arial, Helvetica, sans-serif; fill:#1e2f3e; text-anchor:middle; dominant-baseline:middle; }
  #ts-svg .ts-pipe { fill:none; stroke:#969696; stroke-width:15; stroke-linejoin:round; stroke-linecap:round; }
  #ts-svg .ts-pipe-highlight { fill:none; stroke:#d8d8d8; stroke-width:4; stroke-linejoin:round; stroke-linecap:round; }
  #ts-svg .ts-flow-in { fill:none; stroke:#9a8b7a; stroke-width:9; stroke-linecap:round; stroke-dasharray:14 20; }
  #ts-svg .ts-flow-out { fill:none; stroke:#7fc6ec; stroke-width:9; stroke-linecap:round; stroke-dasharray:14 20; }
  #ts-svg .ts-flow-air { fill:none; stroke:#eaf4fb; stroke-width:5; stroke-linecap:round; stroke-dasharray:8 16; }
`;

interface Props {
  className?: string;
}

export function TreatmentStationGraphic({ className }: Props) {
  return (
    <svg
      id="ts-svg"
      className={cn('h-auto w-full select-none', className)}
      viewBox="0 0 900 1200"
      role="img"
      aria-labelledby="ts-title ts-desc"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="ts-title">Пречистителна станица — технички пресек</title>
      <desc id="ts-desc">
        Слоевит технички приказ на пречистителна станица со влез, распределител, таложник,
        филтерски медиум, носечки медиум, аерациона цевка, дифузер, излез и вентилатор.
      </desc>

      <style>{STYLES}</style>

      <defs>
        <linearGradient id="ts-shellGrad" x1="0" x2="1">
          <stop offset="0" stopColor="#edf3d7" />
          <stop offset="0.5" stopColor="#dfe8bd" />
          <stop offset="1" stopColor="#cddba2" />
        </linearGradient>
        <linearGradient id="ts-greenGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2f8b58" />
          <stop offset="1" stopColor="#17663d" />
        </linearGradient>
        <linearGradient id="ts-waterGrad" x1="0" x2="1">
          <stop offset="0" stopColor="#77c8ef" stopOpacity="0.92" />
          <stop offset="1" stopColor="#4da8d8" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="ts-settlingGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a95f45" />
          <stop offset="1" stopColor="#7d412f" />
        </linearGradient>
        <linearGradient id="ts-sludgeGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8a4b32" />
          <stop offset="1" stopColor="#3f2117" />
        </linearGradient>
        <linearGradient id="ts-orangePipe" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f5a23c" />
          <stop offset="1" stopColor="#c96514" />
        </linearGradient>

        <pattern id="ts-filterPattern" width="18" height="15" patternUnits="userSpaceOnUse">
          <rect width="18" height="15" fill="#caa753" />
          <circle cx="5" cy="5" r="3.1" fill="#d9bd70" />
          <circle cx="13" cy="10" r="3.3" fill="#b9913f" />
          <circle cx="17" cy="3" r="2.3" fill="#e2ca85" />
        </pattern>
        <pattern id="ts-supportPattern" width="16" height="14" patternUnits="userSpaceOnUse">
          <rect width="16" height="14" fill="#8f5c3d" />
          <circle cx="4" cy="4" r="2.5" fill="#a96c49" />
          <circle cx="12" cy="9" r="2.7" fill="#70432e" />
        </pattern>

        <filter id="ts-softShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.14" />
        </filter>

        <marker
          id="ts-arrow"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#2f4050" />
        </marker>

        <clipPath id="ts-tankInteriorClip">
          <path d="M220 365 L220 595 L250 645 L335 745 L420 845 L505 745 L590 645 L620 595 L620 365 Z" />
        </clipPath>
      </defs>

      {/* GROUND */}
      <g id="ground">
        <rect x="20" y="280" width="840" height="18" fill="#5c8c38" />
        <path
          d="M20 298 H860 V355 C825 330,800 350,765 330 C720 308,675 346,635 326 C580 302,535 348,485 327 C430 303,385 346,335 328 C270 304,230 350,175 325 C120 302,75 340,20 320 Z"
          fill="#d8d8d4"
          opacity="0.95"
        />
        <line x1="20" y1="298" x2="860" y2="298" stroke="#84928d" strokeWidth="2" />
      </g>

      {/* TANK SHELL */}
      <g id="tank-shell" filter="url(#ts-softShadow)">
        <path
          id="tank-body"
          d="M245 235 Q420 195 595 235 L595 360 Q590 410 620 450 L620 595 L505 745 L420 845 L335 745 L220 595 L220 450 Q250 410 245 360 Z"
          fill="url(#ts-shellGrad)"
          className="ts-outline"
        />
        <rect x="245" y="225" width="350" height="28" rx="6" fill="url(#ts-greenGrad)" stroke="#17663d" strokeWidth="2" />
        <path d="M245 235 Q420 195 595 235" fill="none" stroke="#2a7d50" strokeWidth="4" />
        <line x1="220" y1="450" x2="620" y2="450" stroke="#6f9f55" strokeWidth="4" />
      </g>

      {/* INTERIOR MEDIA */}
      <g id="interior" clipPath="url(#ts-tankInteriorClip)" opacity="0">
        <rect id="water-left" x="220" y="505" width="60" height="190" fill="url(#ts-waterGrad)" />
        <rect id="water-right" x="560" y="505" width="60" height="190" fill="url(#ts-waterGrad)" />
        <rect id="settling-zone" x="280" y="505" width="280" height="95" fill="url(#ts-settlingGrad)" />
        <rect id="filter-media" x="280" y="600" width="280" height="145" fill="url(#ts-filterPattern)" />
        <path id="support-media" d="M280 745 H560 L505 800 L420 845 L335 800 Z" fill="url(#ts-supportPattern)" />
        <path id="sludge-zone" d="M335 800 H505 L420 845 Z" fill="url(#ts-sludgeGrad)" />
        <rect x="280" y="505" width="280" height="340" fill="none" stroke="#7a563d" strokeWidth="2" />
      </g>

      {/* SEDIMENT PARTICLES (animated downward) */}
      <g id="sediment-particles" opacity="0" fill="#6f4230" aria-hidden="true">
        <circle cx="330" cy="520" r="4" />
        <circle cx="380" cy="535" r="3.4" />
        <circle cx="430" cy="515" r="4.4" />
        <circle cx="470" cy="540" r="3" />
        <circle cx="360" cy="560" r="3.8" />
        <circle cx="500" cy="525" r="3.6" />
        <circle cx="410" cy="555" r="4.2" />
        <circle cx="345" cy="585" r="3.2" />
        <circle cx="455" cy="575" r="3.9" />
        <circle cx="490" cy="560" r="3.3" />
      </g>

      {/* INLET */}
      <g id="inlet-system" opacity="0">
        <rect x="160" y="460" width="135" height="26" rx="4" fill="url(#ts-orangePipe)" stroke="#a65213" strokeWidth="2" />
        <path d="M295 473 L350 495" stroke="#d28b42" strokeWidth="4" />
        <path d="M302 480 L356 505" stroke="#d28b42" strokeWidth="3" />
        <path d="M310 486 L361 515" stroke="#d28b42" strokeWidth="2" />
      </g>

      {/* INLET FLOW (animated) */}
      <path id="inlet-flow" className="ts-flow-in" d="M175 473 H292 L352 505" opacity="0" />
      <g id="inlet-particles" opacity="0" fill="#8a7461" aria-hidden="true">
        <circle cx="210" cy="473" r="3.5" />
        <circle cx="250" cy="473" r="3" />
        <circle cx="330" cy="497" r="3.2" />
      </g>

      {/* DISTRIBUTOR */}
      <g id="distributor" opacity="0">
        <line x1="292" y1="505" x2="555" y2="505" stroke="#5b7b53" strokeWidth="4" />
        <line x1="300" y1="505" x2="300" y2="525" stroke="#5b7b53" strokeWidth="3" />
      </g>

      {/* AERATION PIPE */}
      <g id="aeration-system" opacity="0">
        <path d="M620 505 H520 V470 H420 V805" className="ts-pipe" />
        <path d="M620 505 H520 V470 H420 V805" className="ts-pipe-highlight" />
        <rect x="400" y="795" width="40" height="60" rx="4" fill="#3f444a" stroke="#1f2328" strokeWidth="3" />
        <circle cx="420" cy="823" r="8" fill="#111" />
        <g id="air-bubbles" fill="#eef8ff" stroke="#6fa9c6" strokeWidth="1.3" aria-hidden="true">
          <circle cx="396" cy="580" r="5" />
          <circle cx="440" cy="565" r="4" />
          <circle cx="375" cy="548" r="3.5" />
          <circle cx="460" cy="538" r="4" />
          <circle cx="404" cy="520" r="3" />
          <circle cx="430" cy="610" r="5" />
          <circle cx="380" cy="625" r="4" />
          <circle cx="455" cy="640" r="3.5" />
          <circle cx="395" cy="670" r="4" />
          <circle cx="438" cy="690" r="4.5" />
          <circle cx="370" cy="700" r="3.5" />
          <circle cx="475" cy="720" r="4" />
        </g>
      </g>

      {/* AERATION AIRFLOW (animated) */}
      <path id="aeration-flow" className="ts-flow-air" d="M756 330 V380 H620 V505 H520 V470 H420 V800" opacity="0" />

      {/* OUTLET */}
      <g id="outlet-system" opacity="0">
        <rect x="545" y="505" width="115" height="26" rx="4" fill="url(#ts-orangePipe)" stroke="#a65213" strokeWidth="2" />
        <path
          id="outlet-water"
          d="M660 519 C688 520 698 532 715 540 C732 548 748 548 765 544"
          fill="none"
          stroke="#55b9ea"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M663 525 C690 526 700 538 716 546 C734 555 750 554 766 551"
          fill="none"
          stroke="#c9efff"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* BLOWER / SECONDARY CHAMBER */}
      <g id="blower-system" opacity="0">
        <path d="M690 245 Q755 225 820 245 L820 355 H690 Z" fill="url(#ts-shellGrad)" className="ts-outline" />
        <rect x="690" y="235" width="130" height="23" rx="6" fill="url(#ts-greenGrad)" stroke="#17663d" strokeWidth="2" />
        <g id="blower" transform="translate(730 285)">
          <rect x="0" y="0" width="52" height="45" rx="7" fill="#a3a5a2" stroke="#666" strokeWidth="2" />
          <rect x="8" y="-12" width="36" height="18" rx="5" fill="#b9bbb8" stroke="#777" strokeWidth="2" />
          <line x1="12" y1="42" x2="12" y2="52" stroke="#555" strokeWidth="4" />
          <line x1="40" y1="42" x2="40" y2="52" stroke="#555" strokeWidth="4" />
        </g>
        <path d="M756 330 V380 H620 V505" className="ts-pipe" />
        <path d="M756 330 V380 H620 V505" className="ts-pipe-highlight" />
      </g>

      {/* DIMENSIONS */}
      <g id="dimensions" opacity="0">
        <line x1="245" y1="180" x2="595" y2="180" className="ts-dim" />
        <line x1="245" y1="185" x2="245" y2="225" className="ts-guide" />
        <line x1="595" y1="185" x2="595" y2="225" className="ts-guide" />
        <text x="420" y="170" className="ts-label" textAnchor="middle">D</text>

        <line x1="220" y1="885" x2="620" y2="885" className="ts-dim" />
        <line x1="220" y1="850" x2="220" y2="890" className="ts-guide" />
        <line x1="620" y1="850" x2="620" y2="890" className="ts-guide" />
        <text x="420" y="875" className="ts-label" textAnchor="middle">D1</text>

        <line x1="135" y1="300" x2="135" y2="470" className="ts-dim" />
        <line x1="140" y1="300" x2="220" y2="300" className="ts-guide" />
        <line x1="140" y1="470" x2="220" y2="470" className="ts-guide" />
        <text x="112" y="390" className="ts-label" textAnchor="middle">h1</text>

        <line x1="850" y1="255" x2="850" y2="505" className="ts-dim" />
        <line x1="820" y1="255" x2="855" y2="255" className="ts-guide" />
        <line x1="620" y1="505" x2="855" y2="505" className="ts-guide" />
        <text x="830" y="390" className="ts-label" textAnchor="middle">h2</text>

        <line x1="850" y1="505" x2="850" y2="845" className="ts-dim" />
        <line x1="620" y1="845" x2="855" y2="845" className="ts-guide" />
        <text x="830" y="680" className="ts-label" textAnchor="middle">h3</text>
      </g>

      {/* CALLOUTS */}
      <g id="callouts" opacity="0">
        <path d="M160 475 H90" className="ts-callout-line" /><circle cx="68" cy="475" r="18" className="ts-callout-circle" /><text x="68" y="475" className="ts-callout-num">1</text>
        <path d="M280 525 H90" className="ts-callout-line" /><circle cx="68" cy="525" r="18" className="ts-callout-circle" /><text x="68" y="525" className="ts-callout-num">2</text>
        <path d="M280 570 H90" className="ts-callout-line" /><circle cx="68" cy="570" r="18" className="ts-callout-circle" /><text x="68" y="570" className="ts-callout-num">3</text>
        <path d="M280 665 H90" className="ts-callout-line" /><circle cx="68" cy="665" r="18" className="ts-callout-circle" /><text x="68" y="665" className="ts-callout-num">4</text>
        <path d="M280 710 H90" className="ts-callout-line" /><circle cx="68" cy="710" r="18" className="ts-callout-circle" /><text x="68" y="710" className="ts-callout-num">5</text>

        <path d="M660 520 H760" className="ts-callout-line" /><circle cx="785" cy="520" r="18" className="ts-callout-circle" /><text x="785" y="520" className="ts-callout-num">6</text>
        <path d="M560 570 H760" className="ts-callout-line" /><circle cx="785" cy="570" r="18" className="ts-callout-circle" /><text x="785" y="570" className="ts-callout-num">7</text>
        <path d="M440 820 H760" className="ts-callout-line" /><circle cx="785" cy="820" r="18" className="ts-callout-circle" /><text x="785" y="820" className="ts-callout-num">8</text>
        <path d="M420 850 H760" className="ts-callout-line" /><circle cx="785" cy="850" r="18" className="ts-callout-circle" /><text x="785" y="850" className="ts-callout-num">9</text>
        <path d="M782 305 H820" className="ts-callout-line" /><circle cx="845" cy="305" r="18" className="ts-callout-circle" /><text x="845" y="305" className="ts-callout-num">10</text>
        <circle cx="845" cy="245" r="18" className="ts-callout-circle" /><text x="845" y="245" className="ts-callout-num">11</text>
      </g>

      {/* LEGEND */}
      <g id="legend" transform="translate(150 940)" opacity="0">
        <g transform="translate(0 0)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>1</text><text x="24" y="5" className="ts-legend">ВЛЕЗЕН ОТВОР</text></g>
        <g transform="translate(0 32)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>2</text><text x="24" y="5" className="ts-legend">РАСПРЕДЕЛИТЕЛ</text></g>
        <g transform="translate(0 64)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>3</text><text x="24" y="5" className="ts-legend">ТАЛОЖНИК</text></g>
        <g transform="translate(0 96)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>4</text><text x="24" y="5" className="ts-legend">ФИЛТЕР МЕДИУМ</text></g>
        <g transform="translate(0 128)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>5</text><text x="24" y="5" className="ts-legend">НОСЕЧКИ МЕДИУМ</text></g>

        <g transform="translate(360 0)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>6</text><text x="24" y="5" className="ts-legend">ИЗЛЕЗЕН ОТВОР</text></g>
        <g transform="translate(360 32)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>7</text><text x="24" y="5" className="ts-legend">ПРОЧИСТЕНА ВОДА</text></g>
        <g transform="translate(360 64)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>8</text><text x="24" y="5" className="ts-legend">АЕРАЦИОНА ЦЕВКА</text></g>
        <g transform="translate(360 96)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>9</text><text x="24" y="5" className="ts-legend">АЕРАЦИОНЕН ДИФУЗЕР</text></g>
        <g transform="translate(360 128)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>10</text><text x="24" y="5" className="ts-legend">ДУВАЊЕ (ВЕНТИЛАТОР)</text></g>
        <g transform="translate(360 160)"><circle cx="0" cy="0" r="11" className="ts-callout-circle" /><text x="0" y="0" className="ts-callout-num" style={{ fontSize: '11px' }}>11</text><text x="24" y="5" className="ts-legend">КОНТРОЛЕН ОТВОР</text></g>
      </g>
    </svg>
  );
}
