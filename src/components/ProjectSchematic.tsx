/**
 * Bespoke domain-authentic SVG architectural schematic rendered inside each project card.
 */
export function ProjectSchematic({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "cookies":
      return (
        <svg viewBox="0 0 360 130" fill="none" aria-hidden="true">
          <rect
            x="10"
            y="24"
            width="92"
            height="82"
            rx="10"
            stroke="var(--accent-text)"
            strokeWidth="1.5"
            fill="var(--surface)"
          />
          <line x1="10" y1="42" x2="102" y2="42" stroke="var(--border-strong)" />
          <circle cx="22" cy="33" r="2.5" fill="var(--signal)" />
          <circle cx="31" cy="33" r="2.5" fill="var(--accent-text)" />
          <rect x="20" y="52" width="72" height="14" rx="4" fill="var(--surface-soft)" />
          <rect x="20" y="72" width="46" height="22" rx="4" fill="var(--surface-soft)" />
          <path
            d="M102 65H142"
            stroke="var(--accent-text)"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
          <rect
            x="142"
            y="34"
            width="96"
            height="62"
            rx="10"
            stroke="var(--cobalt)"
            strokeWidth="1.5"
            fill="var(--surface)"
          />
          <text
            x="190"
            y="60"
            textAnchor="middle"
            fill="var(--text)"
            fontSize="10"
            fontFamily="var(--font-mono)"
            fontWeight="700"
          >
            SUPABASE
          </text>
          <text
            x="190"
            y="76"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            AUTH · DB · RLS
          </text>
          <path
            d="M238 65H274"
            stroke="var(--emerald)"
            strokeWidth="1.6"
          />
          <rect
            x="274"
            y="38"
            width="76"
            height="54"
            rx="10"
            stroke="var(--emerald)"
            strokeWidth="1.5"
            fill="var(--surface)"
          />
          <polygon points="312,50 324,72 300,72" fill="var(--emerald)" opacity="0.85" />
          <text
            x="312"
            y="84"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            VERCEL EDGE
          </text>
        </svg>
      );

    case "beacon":
      return (
        <svg viewBox="0 0 360 130" fill="none" aria-hidden="true">
          <rect
            x="12"
            y="20"
            width="92"
            height="90"
            rx="10"
            stroke="var(--signal)"
            strokeWidth="1.5"
            fill="var(--surface)"
          />
          <text
            x="58"
            y="40"
            textAnchor="middle"
            fill="var(--signal)"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="700"
          >
            ESP32-C3
          </text>
          <text
            x="58"
            y="58"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            MAX30102
          </text>
          <text
            x="58"
            y="72"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            BME680 · I²C
          </text>
          <circle cx="58" cy="92" r="6" stroke="var(--danger)" strokeWidth="1.5" />
          <circle cx="58" cy="92" r="2.5" fill="var(--danger)" />

          <path
            d="M114 65H238"
            stroke="var(--accent-text)"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          <path
            d="M126 65 L142 65 L150 42 L159 86 L169 34 L179 79 L188 65 L226 65"
            stroke="var(--accent-text)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="176"
            y="108"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            BLE GATT TELEMETRY
          </text>

          <rect
            x="248"
            y="20"
            width="98"
            height="90"
            rx="12"
            stroke="var(--emerald)"
            strokeWidth="1.5"
            fill="var(--surface)"
          />
          <text
            x="297"
            y="44"
            textAnchor="middle"
            fill="var(--emerald)"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="700"
          >
            ANDROID
          </text>
          <rect x="264" y="56" width="66" height="16" rx="4" fill="var(--surface-soft)" />
          <text
            x="297"
            y="67"
            textAnchor="middle"
            fill="var(--text)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            74 BPM · OK
          </text>
          <rect x="264" y="78" width="66" height="16" rx="4" fill="var(--surface-soft)" />
          <text
            x="297"
            y="89"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            FG SERVICE
          </text>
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
          <rect
            x="140"
            y="18"
            width="68"
            height="34"
            rx="7"
            fill="var(--surface)"
            stroke="var(--signal)"
            strokeWidth="1.6"
          />
          <text
            x="174"
            y="38"
            textAnchor="middle"
            fill="var(--signal)"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="700"
          >
            PID LOOP
          </text>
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
          <text
            x="176"
            y="95"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            8-CH IR SENSOR ARRAY
          </text>
        </svg>
      );

    case "disaster":
      return (
        <svg viewBox="0 0 360 130" fill="none" aria-hidden="true">
          {[0, 1, 2].map((col) => (
            <g key={col} transform={`translate(${24 + col * 112}, 26)`}>
              <rect
                width="88"
                height="78"
                rx="10"
                fill="var(--surface)"
                stroke={col === 1 ? "var(--signal)" : "var(--accent-text)"}
                strokeWidth="1.5"
              />
              <text
                x="44"
                y="32"
                textAnchor="middle"
                fill="var(--text)"
                fontSize="9"
                fontFamily="var(--font-mono)"
                fontWeight="700"
              >
                {col === 0 ? "LEARN" : col === 1 ? "PLAY" : "PREPARE"}
              </text>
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
          <rect
            x="18"
            y="28"
            width="92"
            height="74"
            rx="10"
            fill="var(--surface)"
            stroke="var(--accent-text)"
            strokeWidth="1.5"
          />
          <text
            x="64"
            y="58"
            textAnchor="middle"
            fill="var(--text)"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="700"
          >
            SCAN & CHECK
          </text>
          <text
            x="64"
            y="74"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="8"
            fontFamily="var(--font-mono)"
          >
            WEB + KOTLIN
          </text>

          <path d="M110 65H142" stroke="var(--accent-text)" strokeWidth="1.6" />
          <rect
            x="142"
            y="24"
            width="86"
            height="82"
            rx="10"
            fill="var(--surface)"
            stroke="var(--emerald)"
            strokeWidth="1.5"
          />
          <path
            d="M185 38 L201 45 V59 C201 70 193 78 185 82 C177 78 169 70 169 59 V45 Z"
            stroke="var(--emerald)"
            strokeWidth="1.6"
            fill="color-mix(in srgb, var(--emerald) 14%, transparent)"
          />
          <text
            x="185"
            y="96"
            textAnchor="middle"
            fill="var(--emerald)"
            fontSize="8"
            fontFamily="var(--font-mono)"
            fontWeight="700"
          >
            VERIFIED
          </text>

          <path d="M228 65H258" stroke="var(--cobalt)" strokeWidth="1.6" />
          <rect
            x="258"
            y="30"
            width="84"
            height="70"
            rx="10"
            fill="var(--surface)"
            stroke="var(--cobalt)"
            strokeWidth="1.5"
          />
          <text
            x="300"
            y="60"
            textAnchor="middle"
            fill="var(--text)"
            fontSize="9"
            fontFamily="var(--font-mono)"
            fontWeight="700"
          >
            MYSQL
          </text>
          <text
            x="300"
            y="75"
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="7.5"
            fontFamily="var(--font-mono)"
          >
            3NF LEDGER
          </text>
        </svg>
      );
  }
}
