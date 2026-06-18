import { useState } from 'react'

const NPTS = 8
const PT_LABELS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8']

// Nominal surface shape: a smooth curve across the SVG
const SVG_W = 340
const SVG_H = 200
const CURVE_Y = (x) => {
  // Gentle sine-like nominal curve
  const t = (x - 40) / (SVG_W - 80)   // 0..1
  return 110 - 30 * Math.sin(t * Math.PI) - 8 * Math.sin(t * 2 * Math.PI)
}
const PT_XS = Array.from({ length: NPTS }, (_, i) => 40 + (i / (NPTS - 1)) * (SVG_W - 80))

export default function ProfileInspector() {
  const [tolerance, setTolerance] = useState(0.100)   // total band width
  const [unequal, setUnequal] = useState(false)
  const [inward, setInward] = useState(0.020)          // towards more material
  const [outward, setOutward] = useState(0.080)        // towards less material
  const [deviations, setDeviations] = useState(Array(NPTS).fill(0.00))

  const halfBand = tolerance / 2
  const loBound = unequal ? -inward : -halfBand    // negative = inward (more material)
  const hiBound = unequal ? outward : halfBand     // positive = outward (less material)

  const SCALE = 60  // px per mm for deviation

  const passes = deviations.map(d => d >= loBound && d <= hiBound)
  const overallPass = passes.every(Boolean)

  const setDev = (i, v) => setDeviations(prev => prev.map((d, j) => j === i ? v : d))

  return (
    <div className="space-y-5">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800 leading-relaxed">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">Chapter 11</span>
          <span className="font-semibold">Profile Tolerances</span>
        </div>
        <strong>How to use:</strong> Adjust individual point deviations to simulate CMM measurements on a curved surface. Toggle <em>Unequal Bilateral</em> to model asymmetric tolerance bands (like the FC Opening on the Apple Watch drawing). Each dot turns red when it exits the tolerance zone.
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
        {/* Tolerance config */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold text-slate-500">
                {unequal ? 'Inward (more material)' : 'Total Tolerance Band'}
              </label>
              <span className="text-xs font-mono font-bold text-blue-600">
                {unequal ? inward.toFixed(3) : tolerance.toFixed(3)} mm
              </span>
            </div>
            <input type="range" min={0.010} max={0.500} step={0.005}
              value={unequal ? inward : tolerance}
              onChange={e => unequal ? setInward(+e.target.value) : setTolerance(+e.target.value)}
              className="w-full" />
          </div>

          {unequal && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-500">Outward (less material)</label>
                <span className="text-xs font-mono font-bold text-green-600">{outward.toFixed(3)} mm</span>
              </div>
              <input type="range" min={0.010} max={0.500} step={0.005} value={outward}
                onChange={e => setOutward(+e.target.value)} className="w-full" />
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              onClick={() => setUnequal(u => !u)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all
                ${unequal ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-slate-600 border-slate-300 hover:border-purple-400'}`}>
              {unequal ? '⊠ Unequal bilateral' : 'Equal bilateral (±)'}
            </button>
            {unequal && (
              <span className="text-xs text-purple-600 font-mono">
                total = {(inward + outward).toFixed(3)} mm
              </span>
            )}
          </div>
        </div>

        {/* Surface visualization */}
        <ProfileSVG
          deviations={deviations} passes={passes}
          loBound={loBound} hiBound={hiBound} scale={SCALE}
        />

        {/* Per-point deviation sliders */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PT_LABELS.map((label, i) => (
            <div key={label}>
              <div className="flex justify-between items-center mb-0.5">
                <label className="text-xs font-semibold text-slate-500">{label}</label>
                <span className={`text-xs font-mono font-bold ${passes[i] ? 'text-green-600' : 'text-red-500'}`}>
                  {deviations[i] >= 0 ? '+' : ''}{deviations[i].toFixed(3)}
                </span>
              </div>
              <input type="range" min={-0.3} max={0.3} step={0.005} value={deviations[i]}
                onChange={e => setDev(i, +e.target.value)} className="w-full" />
              <div className={`text-center text-xs font-bold mt-0.5 rounded py-0.5
                ${passes[i] ? 'text-green-600' : 'text-red-500 bg-red-50'}`}>
                {passes[i] ? '✓' : '✗ FAIL'}
              </div>
            </div>
          ))}
        </div>

        {/* Pass/fail + formula */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className={`rounded-xl p-4 text-center font-bold
            ${overallPass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            <div className="text-lg">{overallPass ? '✓ PASS' : '✗ FAIL'}</div>
            <div className="text-xs font-normal mt-1">
              {passes.filter(Boolean).length}/{NPTS} points within tolerance zone
            </div>
          </div>
          <div className="bg-slate-50 rounded-xl p-4 text-xs text-slate-600 leading-relaxed">
            <strong>Zone definition:</strong><br />
            {unequal
              ? <>Inward limit: −{inward.toFixed(3)} mm (more material)<br />Outward limit: +{outward.toFixed(3)} mm (less material)<br />Total band: {(inward + outward).toFixed(3)} mm (unequal bilateral)</>
              : <>Zone: ±{halfBand.toFixed(3)} mm about nominal<br />Total band: {tolerance.toFixed(3)} mm (equal bilateral)<br />Each point must lie within two parallel planes.</>
            }
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800 leading-relaxed">
          <strong>Apple Watch example:</strong> The FC Opening uses an unequal bilateral profile of 0.060 total — 0.020 inward (material cannot grow and block the crystal) and 0.040 outward (a slightly larger opening is acceptable). Try matching those values and see how the asymmetric zone looks.
        </div>
      </div>
    </div>
  )
}

// ── SVG surface view ──────────────────────────────────────────────────────────
function ProfileSVG({ deviations, passes, loBound, hiBound, scale }) {
  const pts = PT_XS.map((x, i) => {
    const nomY = CURVE_Y(x)
    return { x, nomY, actY: nomY + deviations[i] * scale * -1, pass: passes[i] }
    // negative: positive deviation = outward from material = upward in drawing (lower Y)
  })

  // Nominal path
  const nomPath = buildPath(PT_XS.map((x, i) => [x, CURVE_Y(x)]))
  // Upper zone boundary (outward = upward = lower Y)
  const hiPath = buildPath(PT_XS.map((x, i) => [x, CURVE_Y(x) + loBound * scale]))
  // Lower zone boundary (inward = downward = higher Y)
  const loPts = PT_XS.map((x, i) => [x, CURVE_Y(x) + hiBound * scale * -1])
  // Wait — let's clarify: loBound is negative (towards material = lower on drawing = higher Y),
  // hiBound is positive (away from material = upper on drawing = lower Y)
  const zoneTopPath = buildPath(PT_XS.map((x) => [x, CURVE_Y(x) - hiBound * scale]))
  const zoneBotPath = buildPath(PT_XS.map((x) => [x, CURVE_Y(x) + Math.abs(loBound) * scale]))

  // Actual surface path
  const actPath = buildPath(pts.map(p => [p.x, p.actY]))

  // Zone polygon (closed)
  const zonePoints = [
    ...PT_XS.map(x => [x, CURVE_Y(x) - hiBound * scale]),
    ...[...PT_XS].reverse().map(x => [x, CURVE_Y(x) + Math.abs(loBound) * scale]),
  ]
  const zonePoly = zonePoints.map(p => p.join(',')).join(' ')

  const allPass = passes.every(Boolean)

  return (
    <svg width={SVG_W} height={SVG_H} viewBox={`0 0 ${SVG_W} ${SVG_H}`}
      className="rounded-xl border border-slate-100 bg-slate-50 w-full">
      {/* Tolerance zone fill */}
      <polygon points={zonePoly}
        fill={allPass ? '#bbf7d0' : '#fecaca'} fillOpacity="0.35" />

      {/* Zone boundary lines */}
      <path d={zoneTopPath} fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" />
      <path d={zoneBotPath} fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" />

      {/* Nominal surface */}
      <path d={nomPath} fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 2" />

      {/* Actual surface */}
      <path d={actPath} fill="none" stroke={allPass ? '#16a34a' : '#dc2626'} strokeWidth="2.5" />

      {/* Measurement points */}
      {pts.map((p, i) => (
        <g key={i}>
          {/* Deviation line from nominal */}
          {Math.abs(deviations[i]) > 0.002 && (
            <line x1={p.x} y1={p.nomY} x2={p.x} y2={p.actY}
              stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
          )}
          {/* Point dot */}
          <circle cx={p.x} cy={p.actY} r={6}
            fill={p.pass ? '#22c55e' : '#ef4444'}
            stroke="white" strokeWidth="2" />
          <text x={p.x} y={p.actY - 9} textAnchor="middle" fontSize="8" fill="#475569">
            {PT_LABELS[i]}
          </text>
        </g>
      ))}

      {/* Labels */}
      <text x={SVG_W - 8} y={PT_XS.length > 0 ? CURVE_Y(PT_XS[NPTS - 1]) - hiBound * scale - 4 : 20}
        textAnchor="end" fontSize="8" fill="#3b82f6">
        +{Math.abs(hiBound).toFixed(3)} out
      </text>
      <text x={SVG_W - 8} y={PT_XS.length > 0 ? CURVE_Y(PT_XS[NPTS - 1]) + Math.abs(loBound) * scale + 12 : 80}
        textAnchor="end" fontSize="8" fill="#3b82f6">
        −{Math.abs(loBound).toFixed(3)} in
      </text>
      <text x={SVG_W / 2} y={SVG_H - 4} textAnchor="middle" fontSize="9" fill="#94a3b8">
        nominal surface (dashed) · measured surface (solid) · 8 inspection points
      </text>
    </svg>
  )
}

function buildPath(pts) {
  if (pts.length < 2) return ''
  return pts.map(([x, y], i) => (i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)).join(' ')
}
