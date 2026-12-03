import type { ReactNode } from "react";

function SchematicBox({
  x,
  y,
  w,
  h,
  stroke,
  rx = 10,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  stroke: string;
  rx?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={rx}
      stroke={stroke}
      strokeWidth="1.5"
      fill="var(--surface)"
    />
  );
}

function SchematicText({
  x,
  y,
  fill = "var(--muted)",
  size = 8.5,
  bold = false,
  children,
}: {
  x: number;
  y: number;
  fill?: string;
  size?: number;
  bold?: boolean;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill={fill}
      fontSize={size}
      fontFamily="var(--font-mono)"
      fontWeight={bold ? "700" : undefined}
    >
      {children}
    </text>
  );
}

/**
 * Bespoke domain-authentic SVG architectural schematic rendered inside each project card.
 */
export function ProjectSchematic({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "cookies":
      return (
        <svg viewBox="0 0 360 130" fill="none" aria-hidden="true">
          <SchematicBox x={10} y={24} w={92} h={82} stroke="var(--accent-text)" />
          <line x1="10" y1="42" x2="102" y2="42" stroke="var(--border-strong)" />
          <circle cx="22" cy="33" r="2.5" fill="var(--signal)" />
          <circle cx="31" cy="33" r="2.5" fill="var(--accent-text)" />
          <rect x="20" y="52" width="72" height="14" rx="4" fill="var(--surface-soft)" />
          <rect x="20" y="72" width="46" height="22" rx="4" fill="var(--surface-soft)" />
          <path d="M102 65H142" stroke="var(--accent-text)" strokeWidth="1.6" strokeDasharray="4 3" />
          <SchematicBox x={142} y={34} w={96} h={62} stroke="var(--cobalt)" />
          <SchematicText x={190} y={60} fill="var(--text)" size={10} bold>
            SUPABASE
          </SchematicText>
          <SchematicText x={190} y={76}>AUTH · DB · RLS</SchematicText>
          <path d="M238 65H274" stroke="var(--emerald)" strokeWidth="1.6" />
          <SchematicBox x={274} y={38} w={76} h={54} stroke="var(--emerald)" />
          <polygon points="312,50 324,72 300,72" fill="var(--emerald)" opacity="0.85" />
          <SchematicText x={312} y={84} size={8}>VERCEL EDGE</SchematicText>
        </svg>
      );

    case "beacon":
      return (
        <svg viewBox="0 0 360 130" fill="none" aria-hidden="true">
          <SchematicBox x={12} y={20} w={92} h={90} stroke="var(--signal)" />
          <SchematicText x={58} y={40} fill="var(--signal)" size={9} bold>
            ESP32-C3
          </SchematicText>
          <SchematicText x={58} y={58} size={8}>MAX30102</SchematicText>
          <SchematicText x={58} y={72} size={8}>BME680 · I²C</SchematicText>
          <circle cx="58" cy="92" r="6" stroke="var(--danger)" strokeWidth="1.5" />
          <circle cx="58" cy="92" r="2.5" fill="var(--danger)" />

          <path d="M114 65H238" stroke="var(--accent-text)" strokeWidth="1.6" strokeDasharray="4 4" />
          <path
            d="M126 65 L142 65 L150 42 L159 86 L169 34 L179 79 L188 65 L226 65"
            stroke="var(--accent-text)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <SchematicText x={176} y={108}>BLE GATT TELEMETRY</SchematicText>

          <SchematicBox x={248} y={20} w={98} h={90} rx={12} stroke="var(--emerald)" />
          <SchematicText x={297} y={44} fill="var(--emerald)" size={9} bold>
            ANDROID
          </SchematicText>
          <rect x="264" y="56" width="66" height="16" rx="4" fill="var(--surface-soft)" />
          <SchematicText x={297} y={67} fill="var(--text)" size={7.5}>
            74 BPM · OK
          </SchematicText>
          <rect x="264" y="78" width="66" height="16" rx="4" fill="var(--surface-soft)" />
          <SchematicText x={297} y={89} size={7.5}>FG SERVICE</SchematicText>
        </svg>
      );

    case "vehicle":
      return (
        <svg viewBox="0 0 360 130" fill="none" aria-hidden="true">
          <path
            d="M16 96 C 84 96, 98 34, 174 34 C 248 34, 268 90, 344 52"
            stroke="var(--border-strong)"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M16 96 C 84 96, 98 34, 174 34 C 248 34, 268 90, 344 52"
            stroke="var(--accent-text)"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <SchematicBox x={140} y={18} w={68} h={34} rx={7} stroke="var(--signal)" />
          <SchematicText x={174} y={38} fill="var(--signal)" size={9} bold>
            PID LOOP
          </SchematicText>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={118 + i * 15}
              y="102"
              width="9"
              height="12"
              rx="2"
              fill={i >= 3 && i <= 4 ? "var(--signal)" : "var(--surface-soft)"}
              stroke="var(--border-strong)"
            />
          ))}
          <SchematicText x={176} y={95} size={8}>
            8-CH IR SENSOR ARRAY
          </SchematicText>
        </svg>
      );

    case "disaster":
      return (
        <svg viewBox="0 0 360 130" fill="none" aria-hidden="true">
          {["LEARN", "PLAY", "PREPARE"].map((label, col) => (
            <g key={label} transform={`translate(${24 + col * 112}, 26)`}>
              <SchematicBox
                x={0}
                y={0}
                w={88}
                h={78}
                stroke={col === 1 ? "var(--signal)" : "var(--accent-text)"}
              />
              <SchematicText x={44} y={32} fill="var(--text)" size={9} bold>
                {label}
              </SchematicText>
              <rect x="14" y="44" width="60" height="8" rx="4" fill="var(--surface-soft)" />
              <rect x="14" y="58" width="42" height="8" rx="4" fill="var(--surface-soft)" />
            </g>
          ))}
          <line x1="112" y1="65" x2="136" y2="65" stroke="var(--accent-text)" strokeWidth="1.6" />
          <line x1="224" y1="65" x2="248" y2="65" stroke="var(--accent-text)" strokeWidth="1.6" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 130" fill="none" aria-hidden="true">
          <SchematicBox x={18} y={28} w={92} h={74} stroke="var(--accent-text)" />
          <SchematicText x={64} y={58} fill="var(--text)" size={9} bold>
            SCAN &amp; CHECK
          </SchematicText>
          <SchematicText x={64} y={74} size={8}>WEB + KOTLIN</SchematicText>

          <path d="M110 65H142" stroke="var(--accent-text)" strokeWidth="1.6" />
          <SchematicBox x={142} y={24} w={86} h={82} stroke="var(--emerald)" />
          <path
            d="M185 38 L201 45 V59 C201 70 193 78 185 82 C177 78 169 70 169 59 V45 Z"
            stroke="var(--emerald)"
            strokeWidth="1.6"
            fill="color-mix(in srgb, var(--emerald) 14%, transparent)"
          />
          <SchematicText x={185} y={96} fill="var(--emerald)" size={8} bold>
            VERIFIED
          </SchematicText>

          <path d="M228 65H258" stroke="var(--cobalt)" strokeWidth="1.6" />
          <SchematicBox x={258} y={30} w={84} h={70} stroke="var(--cobalt)" />
          <SchematicText x={300} y={60} fill="var(--text)" size={9} bold>
            MYSQL
          </SchematicText>
          <SchematicText x={300} y={75} size={7.5}>3NF LEDGER</SchematicText>
        </svg>
      );
  }
}
