/**
 * FormToleranceViz — live visualizer for form tolerances.
 * Tabs: Flatness, Straightness, Circularity
 * Sliders control tolerance value and surface deviation.
 * Shows PASS/FAIL in real time.
 */

import { useState, useEffect, useRef } from 'react'

const TABS = [
  { id: 'flatness',     label: 'Flatness',     icon: '⏥' },
  { id: 'straightness', label: 'Straightness', icon: '⏤' },
  { id: 'circularity',  label: 'Circularity',  icon: '○' },
]

export default function FormToleranceViz() {
  const [tab,       setTab]       = useState('flatness')
  const [tolerance, setTolerance] = useState(0.4)   // mm (display)
  const [deviation, setDeviation] = useState(0.3)   // mm (display)

  const isPassing = deviation <= tolerance

  return (
    <div className="space-y-5">
      {/* Tab bar */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all
              ${tab === t.id ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <span>{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 grid grid-cols-2 gap-5">
        <div>
          <div className="flex justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-600">
              Tolerance Value
            </label>
            <span className="font-mono text-sm font-bold text-blue-600">{tolerance.toFixed(2)} mm</span>
          </div>
          <input
            type="range" min={0.05} max={2.0} step={0.05}
            value={tolerance}
            onChange={e => setTolerance(+e.target.value)}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>0.05</span><span>2.00 mm</span>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-600">
              Surface Deviation
            </label>
            <span className={`font-mono text-sm font-bold ${isPassing ? 'text-green-600' : 'text-red-500'}`}>
              {deviation.toFixed(2)} mm
            </span>
          </div>
          <input
            type="range" min={0.01} max={2.5} step={0.01}
            value={deviation}
            onChange={e => setDeviation(+e.target.value)}
            className={`w-full ${isPassing ? 'accent-green-500' : 'accent-red-500'}`}
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>0.01</span><span>2.50 mm</span>
          </div>
        </div>
      </div>

      {/* Pass/Fail badge */}
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 font-semibold
        ${isPassing
          ? 'bg-green-50 border-green-300 text-green-700'
          : 'bg-red-50 border-red-300 text-red-700'}`}>
        <span className="text-2xl">{isPassing ? '✓' : '✗'}</span>
        <div>
          <div className="font-bold">{isPassing ? 'PASS' : 'FAIL'}</div>
          <div className="text-xs font-normal opacity-80">
            {isPassing
              ? `Deviation (${deviation.toFixed(2)}) ≤ Tolerance (${tolerance.toFixed(2)}) — feature within specification`
              : `Deviation (${deviation.toFixed(2)}) > Tolerance (${tolerance.toFixed(2)}) — feature out of specification`}
          </div>
        </div>
      </div>

      {/* SVG visualization */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        {tab === 'flatness'     && <FlatnessViz tolerance={tolerance} deviation={deviation} isPassing={isPassing} />}
        {tab === 'straightness' && <StraightnessViz tolerance={tolerance} deviation={deviation} isPassing={isPassing} />}
        {tab === 'circularity'  && <CircularityViz tolerance={tolerance} deviation={deviation} isPassing={isPassing} />}
      </div>

      {/* Info callout */}
      <ConceptNote tab={tab} />
    </div>
  )
}

/* ── Flatness ── */
function FlatnessViz({ tolerance, deviation, isPassing }) {
  const W = 460, H = 180
  const surfaceY = 100    // nominal surface y
  const scaleY = 40       // 1mm = 40px (visual)

  // Generate a wavy surface profile (pseudo-random but deterministic)
  const pts = []
  const nPts = 80
  for (let i = 0; i <= nPts; i++) {
    const x = 20 + (i / nPts) * (W - 40)
    const wave = (
      Math.sin(i * 0.22) * 0.6 +
      Math.sin(i * 0.37 + 1) * 0.3 +
      Math.sin(i * 0.08 + 0.5) * 0.1
    )
    const y = surfaceY + wave * deviation * scaleY
    pts.push({ x, y })
  }

  const surfacePath = 'M ' + pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')

  const topZone    = surfaceY - (tolerance * scaleY) / 2
  const bottomZone = surfaceY + (tolerance * scaleY) / 2

  const zoneColor = isPassing ? '#bbf7d0' : '#fecaca'
  const lineColor = isPassing ? '#16a34a' : '#dc2626'

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      {/* tolerance zone band */}
      <rect x="20" y={topZone} width={W - 40} height={tolerance * scaleY}
        fill={zoneColor} fillOpacity="0.6" />

      {/* zone boundary lines */}
      <line x1="20" y1={topZone}    x2={W - 20} y2={topZone}
        stroke={lineColor} strokeWidth="1.5" strokeDasharray="6 3" />
      <line x1="20" y1={bottomZone} x2={W - 20} y2={bottomZone}
        stroke={lineColor} strokeWidth="1.5" strokeDasharray="6 3" />

      {/* Tolerance annotations */}
      <line x1="12" y1={topZone} x2="12" y2={bottomZone}
        stroke="#64748b" strokeWidth="1" />
      <line x1="8" y1={topZone}    x2="16" y2={topZone}    stroke="#64748b" strokeWidth="1" />
      <line x1="8" y1={bottomZone} x2="16" y2={bottomZone} stroke="#64748b" strokeWidth="1" />
      <text x="5" y={(topZone + bottomZone) / 2 + 4} fontSize="8" fill="#64748b"
        textAnchor="middle" transform={`rotate(-90, 5, ${(topZone + bottomZone) / 2})`}>
        {tolerance.toFixed(2)}
      </text>

      {/* surface profile */}
      <path d={surfacePath} fill="none"
        stroke={isPassing ? '#1d4ed8' : '#dc2626'} strokeWidth="2.5" strokeLinejoin="round" />

      {/* Labels */}
      <text x={W - 25} y={topZone - 4} fontSize="9" fill={lineColor} textAnchor="middle" fontFamily="monospace">
        upper zone
      </text>
      <text x={W - 25} y={bottomZone + 11} fontSize="9" fill={lineColor} textAnchor="middle" fontFamily="monospace">
        lower zone
      </text>
      <text x={W / 2} y={H - 6} fontSize="10" fill="#64748b" textAnchor="middle">
        Surface profile (side view)
      </text>
    </svg>
  )
}

/* ── Straightness ── */
function StraightnessViz({ tolerance, deviation, isPassing }) {
  const W = 460, H = 160
  const lineY = H / 2
  const scaleY = 40

  const pts = []
  const nPts = 80
  for (let i = 0; i <= nPts; i++) {
    const x = 20 + (i / nPts) * (W - 40)
    const wave = (
      Math.sin(i * 0.18 + 0.3) * 0.55 +
      Math.sin(i * 0.41) * 0.35 +
      Math.cos(i * 0.09) * 0.1
    )
    const y = lineY + wave * deviation * scaleY
    pts.push({ x, y })
  }
  const surfacePath = 'M ' + pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')

  const top    = lineY - (tolerance * scaleY) / 2
  const bottom = lineY + (tolerance * scaleY) / 2
  const zoneColor = isPassing ? '#bbf7d0' : '#fecaca'
  const lineColor = isPassing ? '#16a34a' : '#dc2626'

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      <rect x="20" y={top} width={W - 40} height={tolerance * scaleY}
        fill={zoneColor} fillOpacity="0.6" />
      <line x1="20" y1={top}    x2={W - 20} y2={top}    stroke={lineColor} strokeWidth="1.5" strokeDasharray="6 3" />
      <line x1="20" y1={bottom} x2={W - 20} y2={bottom} stroke={lineColor} strokeWidth="1.5" strokeDasharray="6 3" />
      {/* Nominal line */}
      <line x1="20" y1={lineY} x2={W - 20} y2={lineY}
        stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
      <path d={surfacePath} fill="none"
        stroke={isPassing ? '#1d4ed8' : '#dc2626'} strokeWidth="2.5" strokeLinejoin="round" />
      <text x={W / 2} y={H - 4} fontSize="10" fill="#64748b" textAnchor="middle">
        Line element (top view of surface)
      </text>
    </svg>
  )
}

/* ── Circularity ── */
function CircularityViz({ tolerance, deviation, isPassing }) {
  const cx = 180, cy = 110, R = 70
  const scaleR = 30  // 1mm = 30px (visual)
  const W = 420, H = 220

  const nPts = 120
  const pts = []
  for (let i = 0; i <= nPts; i++) {
    const angle = (i / nPts) * Math.PI * 2
    const wave = (
      Math.cos(angle * 3 + 0.5) * 0.45 +
      Math.sin(angle * 5 + 1)   * 0.35 +
      Math.cos(angle * 2 + 0.3) * 0.2
    )
    const r = R + wave * deviation * scaleR
    pts.push({
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    })
  }
  const surfacePath = 'M ' + pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ') + ' Z'

  const innerR = R - (tolerance * scaleR) / 2
  const outerR = R + (tolerance * scaleR) / 2
  const zoneColor = isPassing ? '#bbf7d0' : '#fecaca'
  const lineColor = isPassing ? '#16a34a' : '#dc2626'

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      {/* Annular tolerance zone */}
      <circle cx={cx} cy={cy} r={outerR} fill={zoneColor} fillOpacity="0.5" />
      <circle cx={cx} cy={cy} r={innerR} fill="white" />
      {/* Zone boundary circles */}
      <circle cx={cx} cy={cy} r={outerR} fill="none" stroke={lineColor} strokeWidth="1.5" strokeDasharray="5 3" />
      <circle cx={cx} cy={cy} r={innerR} fill="none" stroke={lineColor} strokeWidth="1.5" strokeDasharray="5 3" />
      {/* Nominal circle */}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
      {/* Actual surface */}
      <path d={surfacePath} fill="none"
        stroke={isPassing ? '#1d4ed8' : '#dc2626'} strokeWidth="2" />
      {/* Center */}
      <circle cx={cx} cy={cy} r="3" fill="#1e293b" />
      <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} stroke="#1e293b" strokeWidth="1" />
      <line x1={cx} y1={cy - 8} x2={cx} y2={cy + 8} stroke="#1e293b" strokeWidth="1" />

      {/* Annotation: zone width */}
      <line x1={cx} y1={cy} x2={cx + outerR + 5} y2={cy} stroke="#64748b" strokeWidth="1" />
      <text x={cx + outerR + 8} y={cy + 4} fontSize="9" fill="#64748b" fontFamily="monospace">
        Ø tolerance zone width: {tolerance.toFixed(2)} mm
      </text>

      <text x={W / 2} y={H - 4} fontSize="10" fill="#64748b" textAnchor="middle">
        Cross-section (front view) — exaggerated deviation
      </text>
    </svg>
  )
}

/* ── Concept notes per tab ── */
function ConceptNote({ tab }) {
  const notes = {
    flatness: {
      title: 'Flatness',
      body: 'The entire surface must lie between two parallel planes separated by the tolerance value. '
        + 'No datum is required — flatness is a pure form control. '
        + 'The flatness value must be less than the size tolerance (Rule #1).',
    },
    straightness: {
      title: 'Straightness',
      body: 'Applied to a surface: each longitudinal line element must lie within two parallel lines. '
        + 'Applied to an axis (with Ø): the axis must lie within a cylindrical zone. '
        + 'No datum required. Straightness of an axis can exceed the MMC boundary.',
    },
    circularity: {
      title: 'Circularity (Roundness)',
      body: 'Each individual circular cross-section must lie within an annular tolerance zone. '
        + 'The zone is the radial distance between two concentric circles. '
        + 'Applied cross-section by cross-section — it does NOT control taper or overall cylindrical shape.',
    },
  }
  const note = notes[tab]
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-600">
      <div className="font-semibold text-slate-700 mb-1">{note.title} — Concept</div>
      {note.body}
    </div>
  )
}
