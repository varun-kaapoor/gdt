import { useState } from 'react'

const TYPES = ['Parallelism', 'Perpendicularity', 'Angularity']

const NOTES = {
  Parallelism: 'The tolerance zone is two parallel planes oriented parallel to the datum. The zone may translate freely up/down, but its orientation is locked. Measured value = max − min of surface deviations across the surface.',
  Perpendicularity: 'The tolerance zone is two parallel planes oriented at exactly 90° to the datum. Applied to a surface it also refines flatness. The right-angle relationship to the datum is the fundamental constraint.',
  Angularity: 'The tolerance zone is two parallel planes at the basic (exact) angle to the datum. The zone may translate but must hold the exact angle. Note: Angularity at 0° becomes parallelism; at 90° it becomes perpendicularity.',
}

export default function OrientationViz() {
  const [type, setType] = useState('Parallelism')
  const [tolerance, setTolerance] = useState(0.20)
  const [deviation, setDeviation] = useState(0.12)
  const [angle, setAngle] = useState(30)

  const pass = deviation <= tolerance

  return (
    <div className="space-y-5">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800 leading-relaxed">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">Chapter 6</span>
          <span className="font-semibold">Orientation Tolerances &amp; the Hierarchy</span>
        </div>
        <strong>How to use:</strong> Pick an orientation type, then drag the <em>Surface Deviation</em> slider past the tolerance value to see the zone turn red. Notice the tolerance zone orientation changes for each type — but the zone width stays the same.
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
        {/* Tab switcher */}
        <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
          {TYPES.map(t => (
            <button key={t} onClick={() => setType(t)}
              className={`flex-1 text-xs font-semibold py-2 rounded-lg transition-all
                ${type === t ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* SVG */}
          <div className="flex flex-col items-center">
            <svg width="300" height="240" viewBox="0 0 300 240" className="overflow-visible">
              {type === 'Parallelism' && <ParallelismSVG tolerance={tolerance} deviation={deviation} pass={pass} />}
              {type === 'Perpendicularity' && <PerpendicularitySVG tolerance={tolerance} deviation={deviation} pass={pass} />}
              {type === 'Angularity' && <AngularitySVG tolerance={tolerance} deviation={deviation} angle={angle} pass={pass} />}
            </svg>
          </div>

          {/* Controls + result */}
          <div className="space-y-4">
            <Slider label="Tolerance Zone Width" value={tolerance} min={0.05} max={1.0} step={0.01}
              onChange={setTolerance} unit="mm" color="text-blue-600" />

            <Slider label="Surface Deviation" value={deviation} min={0.01} max={1.2} step={0.01}
              onChange={setDeviation} unit="mm" color="text-slate-700" />

            {type === 'Angularity' && (
              <Slider label="Basic Angle" value={angle} min={10} max={80} step={5}
                onChange={setAngle} unit="°" color="text-purple-600" />
            )}

            <div className={`rounded-xl p-3 text-center font-bold text-sm
              ${pass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {pass ? '✓ PASS' : '✗ FAIL'} — deviation {deviation.toFixed(2)} mm {pass ? '≤' : '>'} tolerance {tolerance.toFixed(2)} mm
            </div>

            <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-600 leading-relaxed">
              <strong>{type}</strong> — {NOTES[type]}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Slider({ label, value, min, max, step, onChange, unit, color }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-xs font-semibold text-slate-500">{label}</label>
        <span className={`text-xs font-mono font-bold ${color}`}>{value.toFixed(unit === '°' ? 0 : 2)}{unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(+e.target.value)} className="w-full" />
    </div>
  )
}

// ── Parallelism ──────────────────────────────────────────────────────────────
function ParallelismSVG({ tolerance, deviation, pass }) {
  const W = 300, datumY = 200
  const scale = 60  // px per mm
  const zonePx = Math.min(tolerance * scale, 100)
  const devPx = Math.min(deviation * scale, 100)
  const zoneTopY = datumY - 80

  // Wavy surface at top of zone when passing, outside when failing
  const surfY = pass ? zoneTopY + devPx * 0.6 : zoneTopY - devPx * 0.3
  const pts = 16
  const wave = Array.from({ length: pts + 1 }, (_, i) => {
    const x = 30 + (i / pts) * 240
    const w = Math.sin(i * 0.8) * 0.55 + Math.sin(i * 1.4 + 0.5) * 0.3
    return `${x},${surfY + w * devPx * 0.7}`
  })
  const surfPath = 'M ' + wave.join(' L ')

  // Zone boundary lines — float at same position as surface centre
  const zoneMidY = surfY + (pass ? devPx * 0.15 : 0)
  const zBotY = Math.min(datumY - 8, zoneMidY + zonePx / 2)
  const zTopY = zBotY - zonePx

  return (
    <g>
      {/* Datum slab */}
      <rect x={20} y={datumY} width={260} height={18} fill="#e2e8f0" rx="2" />
      <line x1={20} y1={datumY} x2={280} y2={datumY} stroke="#475569" strokeWidth="2" />
      <text x={288} y={datumY + 12} fontSize="12" fill="#475569" fontWeight="bold">A</text>

      {/* Tolerance zone */}
      <rect x={30} y={zTopY} width={240} height={zonePx} fill="#bfdbfe" fillOpacity="0.45" />
      <line x1={30} y1={zTopY} x2={270} y2={zTopY} stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" />
      <line x1={30} y1={zBotY} x2={270} y2={zBotY} stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" />
      <text x={275} y={(zTopY + zBotY) / 2 + 4} fontSize="10" fill="#3b82f6" fontWeight="bold">
        {tolerance.toFixed(2)}
      </text>
      {/* Parallel arrows showing zone is parallel to datum */}
      {[70, 150, 230].map(x => (
        <line key={x} x1={x} y1={zBotY + 6} x2={x} y2={datumY - 4}
          stroke="#93c5fd" strokeWidth="1" strokeDasharray="3 2" markerEnd="url(#arrowUp)" />
      ))}
      <text x={150} y={zTopY - 8} textAnchor="middle" fontSize="9" fill="#3b82f6">
        zone floats parallel to A
      </text>

      {/* Surface */}
      <path d={surfPath} fill="none" stroke={pass ? '#16a34a' : '#dc2626'} strokeWidth="2.5" />
      <text x={150} y={surfY - devPx * 0.6 - 6} textAnchor="middle" fontSize="9"
        fill={pass ? '#15803d' : '#b91c1c'}>surface</text>
    </g>
  )
}

// ── Perpendicularity ─────────────────────────────────────────────────────────
function PerpendicularitySVG({ tolerance, deviation, pass }) {
  const datumY = 210
  const scale = 60
  const zonePx = Math.min(tolerance * scale, 90)
  const devPx = Math.min(deviation * scale, 90)
  const faceH = 170
  const faceX = 130

  // Zone: vertical band centred at faceX
  const zLeft = faceX - zonePx / 2
  const zRight = faceX + zonePx / 2

  // Surface line (vertical, slightly deviated)
  const surfOffset = pass ? devPx * 0.5 : devPx
  const surfPath = `M ${faceX + surfOffset * 0.4} ${datumY - faceH}
    C ${faceX - surfOffset * 0.6} ${datumY - faceH * 0.7}
      ${faceX + surfOffset * 0.5} ${datumY - faceH * 0.4}
      ${faceX + surfOffset * 0.2} ${datumY}`

  return (
    <g>
      {/* Datum slab */}
      <rect x={20} y={datumY} width={260} height={18} fill="#e2e8f0" rx="2" />
      <line x1={20} y1={datumY} x2={280} y2={datumY} stroke="#475569" strokeWidth="2" />
      <text x={288} y={datumY + 12} fontSize="12" fill="#475569" fontWeight="bold">A</text>

      {/* Right angle symbol */}
      <polyline points={`${faceX - 12},${datumY - 14} ${faceX - 12},${datumY - 2} ${faceX},${datumY - 2}`}
        fill="none" stroke="#475569" strokeWidth="1.5" />

      {/* Zone: two vertical planes */}
      <rect x={zLeft} y={datumY - faceH - 10} width={zonePx} height={faceH + 10}
        fill="#bfdbfe" fillOpacity="0.45" />
      <line x1={zLeft} y1={datumY - faceH - 10} x2={zLeft} y2={datumY}
        stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" />
      <line x1={zRight} y1={datumY - faceH - 10} x2={zRight} y2={datumY}
        stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" />
      <text x={zRight + 4} y={datumY - faceH * 0.5} fontSize="10" fill="#3b82f6" fontWeight="bold">
        {tolerance.toFixed(2)}
      </text>
      <text x={faceX} y={datumY - faceH - 16} textAnchor="middle" fontSize="9" fill="#3b82f6">
        zone ⊥ to datum A
      </text>

      {/* Surface */}
      <path d={surfPath} fill="none" stroke={pass ? '#16a34a' : '#dc2626'} strokeWidth="2.5" />
    </g>
  )
}

// ── Angularity ───────────────────────────────────────────────────────────────
function AngularitySVG({ tolerance, deviation, angle, pass }) {
  const scale = 60
  const zonePx = Math.min(tolerance * scale, 80)
  const devPx = Math.min(deviation * scale, 80)
  const rad = (angle * Math.PI) / 180
  const cx = 60, cy = 200

  // Direction vectors along/perpendicular to surface
  const dx = Math.cos(rad), dy = -Math.sin(rad)  // along surface
  const nx = Math.sin(rad), ny = Math.cos(rad)   // normal to surface

  const len = 170
  const zOff = pass ? devPx * 0.4 : devPx

  // Zone polygon: 4 corners
  const zPts = [
    [cx + nx * (-zonePx / 2),            cy + ny * (-zonePx / 2)],
    [cx + dx * len + nx * (-zonePx / 2), cy + dy * len + ny * (-zonePx / 2)],
    [cx + dx * len + nx * (zonePx / 2),  cy + dy * len + ny * (zonePx / 2)],
    [cx + nx * (zonePx / 2),             cy + ny * (zonePx / 2)],
  ]
  const zonePoly = zPts.map(p => p.join(',')).join(' ')

  // Surface line (offset by deviation from zone centre)
  const sx = cx + nx * zOff, sy = cy + ny * zOff

  return (
    <g>
      {/* Datum */}
      <rect x={20} y={cy} width={260} height={18} fill="#e2e8f0" rx="2" />
      <line x1={20} y1={cy} x2={280} y2={cy} stroke="#475569" strokeWidth="2" />
      <text x={288} y={cy + 12} fontSize="12" fill="#475569" fontWeight="bold">A</text>

      {/* Angle arc + label */}
      <path d={`M ${cx + 28} ${cy} A 28 28 0 0 0 ${cx + 28 * Math.cos(Math.PI / 2 - rad)} ${cy - 28 * Math.sin(Math.PI / 2 - rad)}`}
        fill="none" stroke="#9333ea" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x={cx + 34} y={cy - 8} fontSize="11" fill="#9333ea" fontWeight="bold">{angle}°</text>

      {/* Zone polygon */}
      <polygon points={zonePoly} fill="#bfdbfe" fillOpacity="0.45"
        stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 3" />
      <text x={cx + dx * len * 0.6 + nx * (-zonePx / 2) - 8}
        y={cy + dy * len * 0.6 + ny * (-zonePx / 2) - 6}
        fontSize="10" fill="#3b82f6" fontWeight="bold">{tolerance.toFixed(2)}</text>
      <text x={cx + dx * len / 2} y={cy + dy * len / 2 - 14}
        textAnchor="middle" fontSize="9" fill="#3b82f6">zone at {angle}° basic to A</text>

      {/* Actual surface */}
      <line x1={sx} y1={sy}
        x2={sx + dx * len} y2={sy + dy * len}
        stroke={pass ? '#16a34a' : '#dc2626'} strokeWidth="2.5" />
    </g>
  )
}
