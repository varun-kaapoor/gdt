import { useState, useEffect, useRef } from 'react'

export default function RunoutSimulator() {
  const [type, setType] = useState('circular')
  const [tolerance, setTolerance] = useState(0.060)
  const [eccentricity, setEccentricity] = useState(0.025)
  const [taper, setTaper] = useState(0.040)
  const [wobble, setWobble] = useState(0.030)
  const [running, setRunning] = useState(false)
  const [angle, setAngle] = useState(0)
  const animRef = useRef()

  // Animation loop
  useEffect(() => {
    if (running) {
      const tick = () => {
        setAngle(a => (a + 2.5) % 360)
        animRef.current = requestAnimationFrame(tick)
      }
      animRef.current = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(animRef.current)
    }
  }, [running])

  const rad = (angle * Math.PI) / 180

  // Circular runout: FIM = 2 × eccentricity (measured at one cross-section)
  const circularFIM = 2 * eccentricity

  // Total runout: combines ecc, taper, wobble across the full surface
  const totalFIM = 2 * Math.sqrt(eccentricity ** 2 + (taper / 2) ** 2 + wobble ** 2)

  const fim = type === 'circular' ? circularFIM : totalFIM
  const pass = fim <= tolerance

  // Indicator reading at current angle (for animation)
  // Indicator fixed at top; part rotates → surface Y varies
  const SCALE = 800  // mm to px
  const eccPx = eccentricity * SCALE
  const taperPx = taper * SCALE
  const wobblePx = wobble * SCALE

  // For circular: indicator reading = eccentricity × sin(angle)
  const circReading = eccPx * Math.sin(rad)
  // For total: includes taper component varying along axis + wobble
  const totalReading = eccPx * Math.sin(rad) + wobblePx * Math.cos(rad)
  const indicatorReading = type === 'circular' ? circReading : totalReading

  // Max indicator swing for visual
  const maxSwing = type === 'circular' ? eccPx : Math.sqrt(eccPx ** 2 + wobblePx ** 2)

  return (
    <div className="space-y-5">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800 leading-relaxed">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">Chapter 13</span>
          <span className="font-semibold">Coaxial Controls</span>
        </div>
        <strong>How to use:</strong> Press <strong>▶ Start</strong> to spin the part. Watch the dial indicator move as the surface passes underneath. Circular runout only catches eccentricity; switch to Total Runout and add Taper or Wobble to see those errors show up too.
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
        {/* Type toggle */}
        <div className="flex gap-2">
          {[['circular', 'Circular Runout (↻ one slice)'], ['total', 'Total Runout (↻ full surface)']].map(([val, label]) => (
            <button key={val} onClick={() => setType(val)}
              className={`flex-1 py-2 text-xs font-semibold rounded-xl border transition-all
                ${type === val ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-300 hover:border-blue-300'}`}>
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* SVG animation */}
          <div className="flex flex-col items-center gap-3">
            <RunoutSVG
              type={type} angle={angle} rad={rad}
              eccPx={eccPx} taperPx={taperPx} wobblePx={wobblePx}
              indicatorReading={indicatorReading} maxSwing={maxSwing}
              tolerance={tolerance} pass={pass}
            />
            {/* Play / Stop */}
            <button
              onClick={() => setRunning(r => !r)}
              className={`px-6 py-2 rounded-xl font-bold text-sm transition-all
                ${running
                  ? 'bg-red-100 text-red-700 border border-red-200 hover:bg-red-200'
                  : 'bg-green-100 text-green-700 border border-green-200 hover:bg-green-200'}`}>
              {running ? '⏹ Stop' : '▶ Start rotating'}
            </button>
            {/* Dial indicator readout */}
            <DialIndicator reading={indicatorReading} maxSwing={maxSwing} tolerance={tolerance} pass={pass} />
          </div>

          {/* Controls + results */}
          <div className="space-y-4">
            <Slider label="Tolerance (FIM allowed)" value={tolerance} min={0.005} max={0.30} step={0.005}
              onChange={setTolerance} unit="mm" color="text-blue-600" />
            <Slider label="Eccentricity (axis offset)" value={eccentricity} min={0} max={0.20} step={0.005}
              onChange={setEccentricity} unit="mm" color="text-slate-700" />
            {type === 'total' && (
              <>
                <Slider label="Taper (size variation, end-to-end)" value={taper} min={0} max={0.20} step={0.005}
                  onChange={setTaper} unit="mm" color="text-amber-600" />
                <Slider label="Wobble (axis angle error)" value={wobble} min={0} max={0.20} step={0.005}
                  onChange={setWobble} unit="mm" color="text-purple-600" />
              </>
            )}

            {/* FIM table */}
            <div className="bg-slate-50 rounded-xl overflow-hidden text-xs">
              <div className="bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                FIM Calculation
              </div>
              {type === 'total' && [
                { label: 'Eccentricity component', value: `2 × ${eccentricity.toFixed(3)} = ${(2 * eccentricity).toFixed(3)} mm`, color: '#64748b' },
                { label: 'Taper component', value: `taper/2 = ${(taper / 2).toFixed(3)} mm`, color: '#d97706' },
                { label: 'Wobble component', value: `${wobble.toFixed(3)} mm`, color: '#9333ea' },
              ].map((r, i) => (
                <div key={i} className="flex justify-between px-3 py-1.5 border-t border-slate-200">
                  <span className="text-slate-500">{r.label}</span>
                  <span className="font-mono font-bold" style={{ color: r.color }}>{r.value}</span>
                </div>
              ))}
              <div className="flex justify-between px-3 py-2 border-t border-slate-200">
                <span className="text-slate-600 font-semibold">
                  {type === 'circular' ? 'FIM = 2 × ecc' : 'FIM = 2√(ecc² + (taper/2)² + wobble²)'}
                </span>
                <span className="font-mono font-extrabold text-sm" style={{ color: pass ? '#16a34a' : '#dc2626' }}>
                  {fim.toFixed(4)} mm
                </span>
              </div>
            </div>

            <div className={`rounded-xl p-3 text-center font-bold text-sm
              ${pass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {pass ? '✓ PASS' : '✗ FAIL'} — FIM {fim.toFixed(4)} mm {pass ? '≤' : '>'} {tolerance.toFixed(3)} mm
            </div>

            <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-600 leading-relaxed">
              {type === 'circular'
                ? <><strong>Circular Runout:</strong> The indicator sits at one cross-section. As the part rotates, FIM = 2 × eccentricity. It cannot detect taper or axis wobble — those require traversal.</>
                : <><strong>Total Runout:</strong> The indicator traverses the full length while the part rotates. The cylindrical zone must contain every surface point. Catches everything circular runout does, <em>plus</em> taper, wobble, and axis straightness errors.</>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── SVG animation ─────────────────────────────────────────────────────────────
function RunoutSVG({ type, rad, eccPx, taperPx, wobblePx, indicatorReading, maxSwing, tolerance, pass }) {
  const W = 280, H = 220
  const CX = W / 2, CY = H / 2 + 10
  const SCALE = 800

  if (type === 'circular') {
    // Cross-section view: rotating eccentric circle
    const nomR = 60
    const partCx = CX + eccPx * Math.cos(rad)
    const partCy = CY + eccPx * Math.sin(rad)

    // Tolerance annulus centred on datum axis
    const tolPx = tolerance * SCALE
    const innerR = Math.max(0, nomR - tolPx)
    const outerR = nomR + tolPx

    // Indicator needle at top (x = CX, pointing down)
    const needleBaseY = CY - nomR - 30
    const needleTipY = partCy - nomR  // top of rotating circle
    const indicY = Math.min(needleTipY, CY - 8)

    return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="rounded-xl border border-slate-100 bg-slate-50">
        {/* Datum axis cross */}
        <line x1={CX - 10} y1={CY} x2={CX + 10} y2={CY} stroke="#f59e0b" strokeWidth="2" />
        <line x1={CX} y1={CY - 10} x2={CX} y2={CY + 10} stroke="#f59e0b" strokeWidth="2" />
        <text x={CX + 13} y={CY + 4} fontSize="10" fill="#f59e0b" fontWeight="bold">A</text>

        {/* Tolerance annulus */}
        <circle cx={CX} cy={CY} r={outerR}
          fill={pass ? '#bbf7d0' : '#fecaca'} fillOpacity="0.25"
          stroke={pass ? '#16a34a' : '#dc2626'} strokeWidth="1.5" strokeDasharray="5 3" />
        <circle cx={CX} cy={CY} r={innerR} fill="white" />
        <circle cx={CX} cy={CY} r={innerR}
          fill="none" stroke={pass ? '#16a34a' : '#dc2626'} strokeWidth="1.5" strokeDasharray="5 3" />

        {/* Rotating part circle */}
        <circle cx={partCx} cy={partCy} r={nomR}
          fill="#bfdbfe" fillOpacity="0.3" stroke="#3b82f6" strokeWidth="2.5" />
        {/* Part centre */}
        <circle cx={partCx} cy={partCy} r={3} fill="#3b82f6" />
        {/* Eccentricity line */}
        {eccPx > 2 && (
          <line x1={CX} y1={CY} x2={partCx} y2={partCy}
            stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
        )}

        {/* Indicator */}
        <line x1={CX} y1={needleBaseY} x2={CX} y2={indicY}
          stroke="#374151" strokeWidth="2" strokeLinecap="round" />
        <circle cx={CX} cy={indicY} r={5} fill="#374151" />
        <rect x={CX - 15} y={needleBaseY - 18} width={30} height={18} rx="3" fill="#1e293b" />
        <text x={CX} y={needleBaseY - 6} textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">
          FIM
        </text>

        <text x={CX} y={H - 6} textAnchor="middle" fontSize="9" fill="#94a3b8">
          cross-section view — part rotates
        </text>
      </svg>
    )
  }

  // Total runout: side view of cylinder
  const cylH = 110, cylR = 35
  const cylLeft = CX - cylH / 2, cylRight = CX + cylH / 2
  const tolPx = tolerance * SCALE * 0.5

  // Imperfect surface edges (taper + wobble + ecc)
  const eccOff = eccPx * 0.4
  const tapOff = taperPx * 0.4
  const wobOff = wobblePx * 0.4 * Math.cos(rad)

  const topLeft = CY - cylR + wobOff
  const topRight = CY - cylR - tapOff - wobOff
  const botLeft = CY + cylR + wobOff + eccOff
  const botRight = CY + cylR - tapOff - wobOff + eccOff

  // Indicator traverses left to right based on animation (use angle as proxy for position)
  const tPos = (Math.cos(rad) + 1) / 2  // 0..1
  const indX = cylLeft + tPos * cylH
  const indSurfY = topLeft + (topRight - topLeft) * tPos - eccOff * Math.sin(rad)
  const indBaseY = CY - cylR - 30

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="rounded-xl border border-slate-100 bg-slate-50">
      {/* Tolerance zone cylinder */}
      <rect x={cylLeft - tolPx} y={CY - cylR - tolPx} width={cylH + tolPx * 2} height={(cylR + tolPx) * 2}
        rx="4" fill={pass ? '#bbf7d0' : '#fecaca'} fillOpacity="0.25"
        stroke={pass ? '#16a34a' : '#dc2626'} strokeWidth="1.5" strokeDasharray="5 3" />

      {/* Datum axis */}
      <line x1={cylLeft - 20} y1={CY} x2={cylRight + 20} y2={CY}
        stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 3" />
      <text x={cylRight + 23} y={CY + 4} fontSize="10" fill="#f59e0b" fontWeight="bold">A</text>

      {/* Part surface */}
      <path d={`M ${cylLeft} ${topLeft} Q ${CX} ${(topLeft + topRight) / 2 - tapOff * 0.3} ${cylRight} ${topRight}`}
        fill="none" stroke="#3b82f6" strokeWidth="2" />
      <path d={`M ${cylLeft} ${botLeft} Q ${CX} ${(botLeft + botRight) / 2 + tapOff * 0.3} ${cylRight} ${botRight}`}
        fill="none" stroke="#3b82f6" strokeWidth="2" />
      <line x1={cylLeft} y1={topLeft} x2={cylLeft} y2={botLeft} stroke="#3b82f6" strokeWidth="2" />
      <line x1={cylRight} y1={topRight} x2={cylRight} y2={botRight} stroke="#3b82f6" strokeWidth="2" />

      {/* Traversing indicator */}
      <line x1={indX} y1={indBaseY} x2={indX} y2={indSurfY}
        stroke="#374151" strokeWidth="2" strokeLinecap="round" />
      <circle cx={indX} cy={indSurfY} r={4} fill="#374151" />
      <rect x={indX - 15} y={indBaseY - 18} width={30} height={18} rx="3" fill="#1e293b" />
      <text x={indX} y={indBaseY - 6} textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">FIM</text>

      <text x={CX} y={H - 6} textAnchor="middle" fontSize="9" fill="#94a3b8">
        side view — indicator traverses full length
      </text>
    </svg>
  )
}

// ── Dial indicator ────────────────────────────────────────────────────────────
function DialIndicator({ reading, maxSwing, tolerance, pass }) {
  const SCALE = 800
  const tolPx = tolerance * SCALE
  const angle = maxSwing > 0 ? (reading / maxSwing) * 60 : 0  // ±60°
  const rad = (angle * Math.PI) / 180
  const R = 36
  const NX = R * Math.sin(rad)
  const NY = -R * Math.cos(rad)

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-xs font-semibold text-slate-500">Dial Indicator</div>
      <svg width="100" height="70" viewBox="-50 -10 100 70">
        {/* Dial face */}
        <circle cx={0} cy={0} r={42} fill="white" stroke="#94a3b8" strokeWidth="1.5" />
        {/* Pass zone arc */}
        <path d={`M ${-42 * Math.sin(Math.PI / 3)} ${-42 * Math.cos(Math.PI / 3)}
          A 42 42 0 0 1 ${42 * Math.sin(Math.PI / 3)} ${-42 * Math.cos(Math.PI / 3)}`}
          fill="none" stroke="#bbf7d0" strokeWidth="8" opacity="0.6" />
        {/* Tick marks */}
        {Array.from({ length: 13 }, (_, i) => {
          const a = ((i - 6) / 6) * 60 * Math.PI / 180
          return (
            <line key={i}
              x1={35 * Math.sin(a)} y1={-35 * Math.cos(a)}
              x2={42 * Math.sin(a)} y2={-42 * Math.cos(a)}
              stroke="#94a3b8" strokeWidth={i % 4 === 0 ? 1.5 : 0.8} />
          )
        })}
        {/* Needle */}
        <line x1={0} y1={0} x2={NX} y2={NY} stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        <circle cx={0} cy={0} r={4} fill="#374151" />
        {/* Zero mark */}
        <line x1={0} y1={-36} x2={0} y2={-42} stroke="#374151" strokeWidth="2" />
      </svg>
      <div className={`text-xs font-mono font-bold ${pass ? 'text-green-600' : 'text-red-500'}`}>
        {reading >= 0 ? '+' : ''}{(reading / 800).toFixed(4)} mm
      </div>
    </div>
  )
}

function Slider({ label, value, min, max, step, onChange, unit, color }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-xs font-semibold text-slate-500">{label}</label>
        <span className={`text-xs font-mono font-bold ${color}`}>{value.toFixed(3)}{unit}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(+e.target.value)} className="w-full" />
    </div>
  )
}
