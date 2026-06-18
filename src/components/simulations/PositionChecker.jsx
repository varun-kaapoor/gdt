import { useState, useRef, useCallback } from 'react'

const SVG_W = 280
const SVG_H = 280
const CX = SVG_W / 2
const CY = SVG_H / 2

export default function PositionChecker() {
  const [mmcSize, setMmcSize] = useState(15.9)
  const [lmcSize, setLmcSize] = useState(16.5)
  const [statedTol, setStatedTol] = useState(0.5)
  const [modifier, setModifier] = useState('MMC')
  const [actualSize, setActualSize] = useState(16.1)
  const [xDev, setXDev] = useState(-0.30)
  const [yDev, setYDev] = useState(0.25)
  const [dragging, setDragging] = useState(false)
  const svgRef = useRef()

  const bonus =
    modifier === 'MMC' ? Math.max(0, actualSize - mmcSize) :
    modifier === 'LMC' ? Math.max(0, lmcSize - actualSize) : 0

  const allowedPos = statedTol + bonus
  const actualPos = 2 * Math.sqrt(xDev ** 2 + yDev ** 2)
  const pass = actualPos <= allowedPos

  const maxRange = Math.max(allowedPos * 1.6, 1.2)
  const scale = (SVG_W / 2 - 22) / maxRange

  const dotX = Math.max(10, Math.min(SVG_W - 10, CX + xDev * scale))
  const dotY = Math.max(10, Math.min(SVG_H - 10, CY - yDev * scale))
  const tolR = Math.min(SVG_W / 2 - 16, allowedPos * scale)
  const statedR = Math.min(SVG_W / 2 - 16, statedTol * scale)

  const handlePointerMove = useCallback((e) => {
    if (!dragging) return
    const svg = svgRef.current
    const rect = svg.getBoundingClientRect()
    const svgX = (e.clientX - rect.left) * (SVG_W / rect.width) - CX
    const svgY = (e.clientY - rect.top) * (SVG_H / rect.height) - CY
    setXDev(parseFloat(Math.max(-maxRange, Math.min(maxRange, svgX / scale)).toFixed(3)))
    setYDev(parseFloat(Math.max(-maxRange, Math.min(maxRange, -svgY / scale)).toFixed(3)))
  }, [dragging, scale, maxRange])

  // Grid step: nearest nice increment
  const step = maxRange > 2 ? 1 : maxRange > 0.8 ? 0.5 : 0.2
  const gridVals = []
  for (let v = -Math.ceil(maxRange / step) * step; v <= maxRange; v += step) {
    if (Math.abs(v) > 0.001) gridVals.push(parseFloat(v.toFixed(2)))
  }

  return (
    <div className="space-y-5">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800 leading-relaxed">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">Chapter 5</span>
          <span className="font-semibold">Three Product Plans &amp; Position Inspection</span>
        </div>
        <strong>How to use:</strong> Drag the <strong>dot</strong> on the tolerance zone view to simulate a CMM measurement point, or use the sliders. Slide <em>Actual Size</em> away from MMC to watch the bonus tolerance expand the allowed zone.
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
        {/* Feature config */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'MMC (Ø)', val: mmcSize, set: setMmcSize, hint: 'Smallest hole' },
            { label: 'LMC (Ø)', val: lmcSize, set: setLmcSize, hint: 'Largest hole' },
            { label: 'Stated Tol (Ø)', val: statedTol, set: setStatedTol, hint: 'At MMC' },
          ].map(({ label, val, set, hint }) => (
            <div key={label}>
              <label className="block text-xs font-semibold text-slate-500 mb-1">{label}</label>
              <input type="number" step="0.05" value={val}
                onChange={e => set(+e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm font-mono" />
              <div className="text-xs text-slate-400 mt-0.5">{hint}</div>
            </div>
          ))}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Modifier</label>
            <select value={modifier} onChange={e => setModifier(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm">
              <option>MMC</option><option>LMC</option><option>RFS</option>
            </select>
            <div className="text-xs text-slate-400 mt-0.5">On tolerance</div>
          </div>
        </div>

        {/* Actual size slider */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-500">Actual Measured Size</label>
            <span className="text-xs font-mono font-bold text-blue-600">Ø{actualSize.toFixed(3)}</span>
          </div>
          <input type="range" min={mmcSize} max={lmcSize} step={0.005} value={actualSize}
            onChange={e => setActualSize(+e.target.value)} className="w-full" />
          <div className="flex justify-between text-xs text-slate-400 mt-0.5">
            <span>MMC Ø{mmcSize} → {modifier === 'MMC' ? 'no bonus' : ''}</span>
            <span>LMC Ø{lmcSize} → {modifier === 'MMC' ? `+${(lmcSize - mmcSize).toFixed(3)} bonus` : ''}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
          {/* Draggable SVG */}
          <div className="flex flex-col items-center">
            <div className="text-xs font-semibold text-slate-500 mb-2">Tolerance Zone — drag the dot</div>
            <svg
              ref={svgRef}
              width={SVG_W} height={SVG_H}
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              className="rounded-xl border border-slate-200 bg-slate-50 select-none"
              style={{ cursor: dragging ? 'grabbing' : 'crosshair', touchAction: 'none' }}
              onPointerDown={e => { setDragging(true); e.currentTarget.setPointerCapture(e.pointerId) }}
              onPointerMove={handlePointerMove}
              onPointerUp={() => setDragging(false)}
            >
              {/* Grid */}
              {gridVals.map(v => (
                <g key={v}>
                  <line x1={CX + v * scale} y1={8} x2={CX + v * scale} y2={SVG_H - 8}
                    stroke="#e2e8f0" strokeWidth="1" />
                  <line x1={8} y1={CY - v * scale} x2={SVG_W - 8} y2={CY - v * scale}
                    stroke="#e2e8f0" strokeWidth="1" />
                  <text x={CX + v * scale + 2} y={CY + 10} fontSize="7" fill="#cbd5e1"
                    textAnchor="middle">{v}</text>
                </g>
              ))}
              {/* Main axes */}
              <line x1={CX} y1={6} x2={CX} y2={SVG_H - 6} stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1={6} y1={CY} x2={SVG_W - 6} y2={CY} stroke="#cbd5e1" strokeWidth="1.5" />
              <text x={SVG_W - 12} y={CY - 6} fontSize="9" fill="#94a3b8">X</text>
              <text x={CX + 5} y={14} fontSize="9" fill="#94a3b8">Y</text>

              {/* Stated tol zone (dashed) */}
              <circle cx={CX} cy={CY} r={statedR}
                fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 3" />
              <text x={CX} y={CY - statedR - 5} textAnchor="middle" fontSize="9" fill="#94a3b8">
                Ø{statedTol.toFixed(2)} stated
              </text>

              {/* Allowed zone (bonus included) */}
              <circle cx={CX} cy={CY} r={tolR}
                fill={pass ? '#bbf7d0' : '#fecaca'} fillOpacity="0.35"
                stroke={pass ? '#16a34a' : '#dc2626'} strokeWidth="2" />
              <text x={CX} y={CY - tolR - 7} textAnchor="middle" fontSize="10" fontWeight="bold"
                fill={pass ? '#15803d' : '#b91c1c'}>
                Ø{allowedPos.toFixed(3)}
              </text>

              {/* Deviation lines */}
              <line x1={CX} y1={CY} x2={dotX} y2={CY}
                stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />
              <line x1={dotX} y1={CY} x2={dotX} y2={dotY}
                stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />

              {/* Actual position dot */}
              <circle cx={dotX} cy={dotY} r={8}
                fill={pass ? '#22c55e' : '#ef4444'}
                stroke="white" strokeWidth="2.5"
                style={{ cursor: dragging ? 'grabbing' : 'grab' }} />
              <text x={dotX + 11} y={dotY - 9} fontSize="9" fontWeight="bold"
                fill={pass ? '#15803d' : '#b91c1c'}>
                ({xDev >= 0 ? '+' : ''}{xDev.toFixed(2)},&nbsp;
                {yDev >= 0 ? '+' : ''}{yDev.toFixed(2)})
              </text>

              {/* True position origin */}
              <circle cx={CX} cy={CY} r={4} fill="#475569" />
              <text x={CX + 6} y={CY + 13} fontSize="8" fill="#475569">true pos</text>
            </svg>
          </div>

          {/* Results */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Inspection Report</div>
            {[
              { label: 'Actual size', value: `Ø${actualSize.toFixed(3)}`, color: '#3b82f6' },
              { label: 'Stated tolerance', value: `Ø${statedTol.toFixed(3)}`, color: '#64748b' },
              { label: `Bonus (${modifier})`, value: `+${bonus.toFixed(3)}`, color: '#f59e0b' },
              { label: 'Allowed pos. zone', value: `Ø${allowedPos.toFixed(3)}`, color: '#2563eb', bold: true },
              { label: 'X deviation', value: `${xDev >= 0 ? '+' : ''}${xDev.toFixed(3)}`, color: '#64748b' },
              { label: 'Y deviation', value: `${yDev >= 0 ? '+' : ''}${yDev.toFixed(3)}`, color: '#64748b' },
              { label: 'Actual pos.', value: `Ø${actualPos.toFixed(3)}`, color: pass ? '#16a34a' : '#dc2626', bold: true },
            ].map((r, i) => (
              <div key={i} className="flex justify-between items-center py-1.5 border-b border-slate-100 last:border-0">
                <span className="text-xs text-slate-500">{r.label}</span>
                <span className={`font-mono ${r.bold ? 'text-sm font-extrabold' : 'text-xs font-bold'}`}
                  style={{ color: r.color }}>{r.value}</span>
              </div>
            ))}

            <div className={`rounded-xl p-3 text-center font-bold text-sm
              ${pass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {pass ? '✓ PASS' : '✗ FAIL'} — Ø{actualPos.toFixed(3)} {pass ? '≤' : '>'} Ø{allowedPos.toFixed(3)}
            </div>

            <div className="bg-slate-50 rounded-lg p-3 text-xs font-mono text-slate-500 leading-relaxed">
              Actual pos = 2√(x² + y²)<br />
              = 2√({xDev.toFixed(2)}² + {yDev.toFixed(2)}²)<br />
              = <strong className="text-slate-700">Ø{actualPos.toFixed(3)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
