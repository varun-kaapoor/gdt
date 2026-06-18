/**
 * GDTSymbolSVG — renders each of the 14 GD&T characteristic symbols as proper SVG vector art.
 * Uses a 24×24 viewBox matching standard icon sizing.
 */

const s = (path) => path // identity helper for JSX readability

export default function GDTSymbolSVG({ id, size = 28, color = 'currentColor', className = '' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
  }

  switch (id) {

    // ── FORM ───────────────────────────────────────────────────────────────

    case 'straightness':
      return (
        <svg {...props}>
          <line x1="3" y1="12" x2="21" y2="12" />
        </svg>
      )

    case 'flatness':
      return (
        <svg {...props}>
          <line x1="3" y1="9"  x2="21" y2="9"  />
          <line x1="3" y1="15" x2="21" y2="15" />
        </svg>
      )

    case 'circularity':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      )

    case 'cylindricity':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6"  rx="7" ry="3" />
          <line x1="5"  y1="6"  x2="5"  y2="18" />
          <line x1="19" y1="6"  x2="19" y2="18" />
          <ellipse cx="12" cy="18" rx="7" ry="3" />
        </svg>
      )

    // ── PROFILE ────────────────────────────────────────────────────────────

    case 'profile_line':
      return (
        <svg {...props}>
          <path d="M 3 17 Q 12 4 21 17" />
        </svg>
      )

    case 'profile_surface':
      return (
        <svg {...props}>
          <path d="M 3 17 Q 12 4  21 17" />
          <path d="M 5 19 Q 12 8  19 19" />
        </svg>
      )

    // ── ORIENTATION ────────────────────────────────────────────────────────

    case 'angularity':
      return (
        <svg {...props}>
          <line x1="3" y1="20" x2="12" y2="4"  />
          <line x1="3" y1="20" x2="21" y2="20" />
          {/* small arc indicating the angle */}
          <path d="M 8.5 20 A 6 6 0 0 1 6.5 14.5" strokeWidth="1.4" />
        </svg>
      )

    case 'perpendicularity':
      return (
        <svg {...props}>
          <line x1="12" y1="4"  x2="12" y2="18" />
          <line x1="4"  y1="18" x2="20" y2="18" />
        </svg>
      )

    case 'parallelism':
      return (
        <svg {...props}>
          <line x1="4" y1="15" x2="17" y2="5"  />
          <line x1="7" y1="19" x2="20" y2="9"  />
        </svg>
      )

    // ── LOCATION ───────────────────────────────────────────────────────────

    case 'position':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="7.5" />
          <line x1="3"  y1="12" x2="21" y2="12" />
          <line x1="12" y1="3"  x2="12" y2="21" />
        </svg>
      )

    case 'concentricity':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8"   />
          <circle cx="12" cy="12" r="4"   />
          <circle cx="12" cy="12" r="1.2" fill={color} stroke="none" />
        </svg>
      )

    case 'symmetry':
      return (
        <svg {...props}>
          <line x1="4"  y1="8"  x2="20" y2="8"  />
          <line x1="4"  y1="12" x2="20" y2="12" />
          <line x1="4"  y1="16" x2="20" y2="16" />
        </svg>
      )

    // ── RUNOUT ─────────────────────────────────────────────────────────────

    case 'circular_runout':
      return (
        <svg {...props}>
          {/* axis */}
          <line x1="3" y1="18" x2="21" y2="18" strokeDasharray="3 2" strokeWidth="1.2" />
          {/* arc */}
          <path d="M 6 16 A 7 7 0 0 1 18 16" />
          {/* arrowhead */}
          <polyline points="17,16 18,12 21,15" />
        </svg>
      )

    case 'total_runout':
      return (
        <svg {...props}>
          {/* axis */}
          <line x1="3" y1="19" x2="21" y2="19" strokeDasharray="3 2" strokeWidth="1.2" />
          {/* two arcs */}
          <path d="M 5 17 A 8 8 0 0 1 19 17" />
          <path d="M 5 13 A 8 8 0 0 1 19 13" />
          {/* double arrowheads */}
          <polyline points="18,17 19,13 22,16" />
          <polyline points="6,13  5,17  2,14"  />
        </svg>
      )

    default:
      return (
        <svg {...props}>
          <text x="12" y="16" textAnchor="middle" fontSize="10" stroke="none" fill={color}>?</text>
        </svg>
      )
  }
}
