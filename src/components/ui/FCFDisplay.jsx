/**
 * FCFDisplay — renders a Feature Control Frame as an SVG.
 * Matches the engineering drawing style: compartments separated by vertical lines,
 * outer border, datum boxes with yellow background.
 *
 * Props:
 *   symbol      {string}  GD&T characteristic symbol id
 *   isDiameter  {boolean} prepend Ø to tolerance
 *   tolerance   {string}  tolerance value (e.g. "0.5")
 *   modifier    {string}  'rfs' | 'mmc' | 'lmc'
 *   datums      {Array}   [{ ref: 'A', modifier: 'rfs' }, ...]
 *   scale       {number}  overall scale factor (default 1)
 */

import GDTSymbolSVG from './GDTSymbolSVG'

const MODIFIER_CHAR = { mmc: 'Ⓜ', lmc: 'Ⓛ', rfs: '' }

const H = 36        // compartment height
const PAD = 10      // horizontal padding per compartment
const SYM_W = 40    // symbol compartment width
const MIN_TOL_W = 64 // min tolerance compartment width
const DATUM_W = 34  // each datum compartment width

export default function FCFDisplay({ symbol, isDiameter, tolerance, modifier, datums = [], scale = 1 }) {
  if (!symbol) return null

  const modChar = MODIFIER_CHAR[modifier] || ''
  const tolText = [isDiameter ? 'Ø' : '', tolerance, modChar].join('')

  // Compute compartment widths
  const approxTolWidth = Math.max(MIN_TOL_W, tolText.length * 9 + PAD * 2)
  const activeDatums = datums.filter(d => d.ref.trim() !== '')

  const totalWidth = SYM_W + approxTolWidth + activeDatums.length * DATUM_W

  const cy = H / 2  // vertical center
  const fontSize = 13
  const datumFontSize = 12

  return (
    <svg
      width={totalWidth * scale}
      height={H * scale}
      viewBox={`0 0 ${totalWidth} ${H}`}
      style={{ display: 'block' }}
    >
      {/* Outer border */}
      <rect x="0.75" y="0.75" width={totalWidth - 1.5} height={H - 1.5}
        fill="white" stroke="#1e293b" strokeWidth="1.5" rx="1" />

      {/* ── Compartment 1: characteristic symbol ── */}
      <g>
        <GDTSymbolSVG id={symbol} size={22} color="#1e293b"
          // Render via foreignObject trick — use image/SVG inline
        />
        {/* We draw the symbol inline at the centre of the first compartment */}
        <SymbolGlyph id={symbol} cx={SYM_W / 2} cy={cy} />
        {/* divider */}
        <line x1={SYM_W} y1="1.5" x2={SYM_W} y2={H - 1.5}
          stroke="#1e293b" strokeWidth="1" />
      </g>

      {/* ── Compartment 2: tolerance ── */}
      <g>
        <text
          x={SYM_W + approxTolWidth / 2}
          y={cy + fontSize * 0.38}
          textAnchor="middle"
          fontSize={fontSize}
          fontFamily="JetBrains Mono, monospace"
          fill="#1e293b"
        >
          {tolText || '—'}
        </text>
        {activeDatums.length > 0 && (
          <line x1={SYM_W + approxTolWidth} y1="1.5"
            x2={SYM_W + approxTolWidth} y2={H - 1.5}
            stroke="#1e293b" strokeWidth="1" />
        )}
      </g>

      {/* ── Compartments 3–5: datum references ── */}
      {activeDatums.map((d, i) => {
        const x = SYM_W + approxTolWidth + i * DATUM_W
        const datModChar = MODIFIER_CHAR[d.modifier] || ''
        return (
          <g key={i}>
            {/* datum box yellow background */}
            <rect
              x={x + 0.75} y="0.75"
              width={DATUM_W - 1.5} height={H - 1.5}
              fill="#fef9c3" stroke="none"
            />
            <text
              x={x + DATUM_W / 2}
              y={cy + datumFontSize * 0.38}
              textAnchor="middle"
              fontSize={datumFontSize}
              fontFamily="Inter, sans-serif"
              fontWeight="700"
              fill="#1e293b"
            >
              {d.ref}{datModChar}
            </text>
            {/* divider (except last) */}
            {i < activeDatums.length - 1 && (
              <line
                x1={x + DATUM_W} y1="1.5"
                x2={x + DATUM_W} y2={H - 1.5}
                stroke="#1e293b" strokeWidth="1"
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}

/**
 * SymbolGlyph — minimal inline SVG paths for the FCF symbol compartment.
 * cx/cy is the center of the compartment.
 */
function SymbolGlyph({ id, cx, cy }) {
  const s = 11  // half-size
  const props = {
    fill: 'none',
    stroke: '#1e293b',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  switch (id) {
    case 'straightness':
      return <line {...props} x1={cx - s} y1={cy} x2={cx + s} y2={cy} />
    case 'flatness':
      return <g {...props}>
        <line x1={cx - s} y1={cy - 3} x2={cx + s} y2={cy - 3} />
        <line x1={cx - s} y1={cy + 3} x2={cx + s} y2={cy + 3} />
      </g>
    case 'circularity':
      return <circle {...props} cx={cx} cy={cy} r={s * 0.85} />
    case 'cylindricity':
      return <g {...props}>
        <ellipse cx={cx} cy={cy - 5} rx={s * 0.75} ry={3} />
        <line x1={cx - s * 0.75} y1={cy - 5} x2={cx - s * 0.75} y2={cy + 5} />
        <line x1={cx + s * 0.75} y1={cy - 5} x2={cx + s * 0.75} y2={cy + 5} />
        <ellipse cx={cx} cy={cy + 5} rx={s * 0.75} ry={3} />
      </g>
    case 'profile_line':
      return <path {...props} d={`M ${cx - s} ${cy + 4} Q ${cx} ${cy - 7} ${cx + s} ${cy + 4}`} />
    case 'profile_surface':
      return <g {...props}>
        <path d={`M ${cx - s} ${cy + 4} Q ${cx} ${cy - 7} ${cx + s} ${cy + 4}`} />
        <path d={`M ${cx - s + 2} ${cy + 6} Q ${cx} ${cy - 4} ${cx + s - 2} ${cy + 6}`} />
      </g>
    case 'angularity':
      return <g {...props}>
        <line x1={cx - s} y1={cy + s - 2} x2={cx + 3} y2={cy - s + 2} />
        <line x1={cx - s} y1={cy + s - 2} x2={cx + s} y2={cy + s - 2} />
      </g>
    case 'perpendicularity':
      return <g {...props}>
        <line x1={cx} y1={cy - s + 1} x2={cx} y2={cy + s - 4} />
        <line x1={cx - s + 1} y1={cy + s - 4} x2={cx + s - 1} y2={cy + s - 4} />
      </g>
    case 'parallelism':
      return <g {...props}>
        <line x1={cx - s + 2} y1={cy + 4} x2={cx + s - 2} y2={cy - 4} />
        <line x1={cx - s + 5} y1={cy + 8} x2={cx + s + 1} y2={cy} />
      </g>
    case 'position':
      return <g {...props}>
        <circle cx={cx} cy={cy} r={s * 0.82} />
        <line x1={cx - s} y1={cy} x2={cx + s} y2={cy} />
        <line x1={cx} y1={cy - s} x2={cx} y2={cy + s} />
      </g>
    case 'concentricity':
      return <g {...props}>
        <circle cx={cx} cy={cy} r={s * 0.85} />
        <circle cx={cx} cy={cy} r={s * 0.42} />
        <circle cx={cx} cy={cy} r={1.5} fill="#1e293b" stroke="none" />
      </g>
    case 'symmetry':
      return <g {...props}>
        <line x1={cx - s} y1={cy - 4} x2={cx + s} y2={cy - 4} />
        <line x1={cx - s} y1={cy}     x2={cx + s} y2={cy}     />
        <line x1={cx - s} y1={cy + 4} x2={cx + s} y2={cy + 4} />
      </g>
    case 'circular_runout':
      return <g {...props}>
        <path d={`M ${cx - s} ${cy + 2} A ${s} ${s} 0 0 1 ${cx + s} ${cy + 2}`} />
        <polyline points={`${cx + s - 2},${cy + 2} ${cx + s + 1},${cy - 3} ${cx + s + 4},${cy + 1}`} />
      </g>
    case 'total_runout':
      return <g {...props}>
        <path d={`M ${cx - s} ${cy}     A ${s} ${s} 0 0 1 ${cx + s} ${cy}`} />
        <path d={`M ${cx - s} ${cy + 5} A ${s} ${s} 0 0 1 ${cx + s} ${cy + 5}`} />
        <polyline points={`${cx + s - 2},${cy} ${cx + s + 1},${cy - 5} ${cx + s + 4},${cy - 1}`} />
        <polyline points={`${cx - s + 2},${cy + 5} ${cx - s - 1},${cy + 10} ${cx - s - 4},${cy + 6}`} />
      </g>
    default:
      return <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fill="#1e293b">?</text>
  }
}
