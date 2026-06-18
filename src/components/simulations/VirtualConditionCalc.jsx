import { useState } from 'react'

export default function VirtualConditionCalc() {
  const [featureType, setFeatureType] = useState('hole')
  const [mmcSize, setMmcSize] = useState(12.0)
  const [lmcSize, setLmcSize] = useState(12.6)
  const [geomTol, setGeomTol] = useState(0.4)
  const [modifier, setModifier] = useState('MMC')
  const [actualSize, setActualSize] = useState(12.0)

  const isInternal = featureType === 'hole'

  // Virtual Condition: worst-case mating boundary at MMC
  // Hole: VC = MMC − tol (smallest possible hole, most shifted → smallest envelope)
  // Pin:  VC = MMC + tol (largest possible pin, most shifted → largest envelope)
  const vc = isInternal ? mmcSize - geomTol : mmcSize + geomTol

  // Resultant Condition: worst-case at LMC
  // Hole: RC = LMC + tol (material removed + shifted → largest possible void)
  // Pin:  RC = LMC − tol (material removed + shifted → smallest possible shaft)
  const rc = isInternal ? lmcSize + geomTol : lmcSize - geomTol

  const innerBoundary = isInternal ? vc : rc
  const outerBoundary = isInternal ? rc : vc

  // Bonus tolerance at current actual size (MMC modifier)
  const bonus = modifier === 'MMC'
    ? (isInternal ? Math.max(0, actualSize - mmcSize) : Math.max(0, mmcSize - actualSize))
    : modifier === 'LMC'
    ? (isInternal ? Math.max(0, lmcSize - actualSize) : Math.max(0, actualSize - lmcSize))
    : 0
  const allowedTolAtActual = geomTol + bonus

  // SVG scaling
  const midSize = (mmcSize + lmcSize) / 2
  const maxBoundary = Math.max(Math.abs(vc), Math.abs(rc), lmcSize) + 0.5
  const scale = 78 / maxBoundary

  const r = (d) => Math.min(88, Math.abs(d / 2) * scale)

  return (
    <div className="space-y-5">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800 leading-relaxed">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">Chapter 7</span>
          <span className="font-semibold">Virtual Condition &amp; Material Boundary Modifiers</span>
        </div>
        <strong>How to use:</strong> Set the feature size limits and geometric tolerance. Slide <em>Actual Size</em> to see how bonus tolerance grows as the feature departs from MMC. The Virtual Condition boundary never changes — it is the fixed mating clearance requirement.
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
        {/* Feature type toggle */}
        <div className="flex gap-2">
          {[['hole', 'Internal (Hole)'], ['pin', 'External (Pin / Shaft)']].map(([ft, label]) => (
            <button key={ft} onClick={() => { setFeatureType(ft); setActualSize(ft === 'hole' ? mmcSize : mmcSize) }}
              className={`flex-1 py-2 text-sm font-semibold rounded-xl border transition-all
                ${featureType === ft ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-300 hover:border-blue-300'}`}>
              {label}
            </button>
          ))}
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: `MMC (Ø) — ${isInternal ? 'smallest hole' : 'largest pin'}`, val: mmcSize, set: setMmcSize },
            { label: `LMC (Ø) — ${isInternal ? 'largest hole' : 'smallest pin'}`, val: lmcSize, set: setLmcSize },
            { label: 'Geom. tolerance (Ø)', val: geomTol, set: setGeomTol },
          ].map(({ label, val, set }) => (
            <div key={label}>
              <label className="block text-xs font-semibold text-slate-500 mb-1">{label}</label>
              <input type="number" step="0.05" value={val}
                onChange={e => set(+e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm font-mono" />
            </div>
          ))}
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Modifier</label>
            <select value={modifier} onChange={e => setModifier(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm">
              <option>MMC</option><option>LMC</option><option>RFS</option>
            </select>
          </div>
        </div>

        {/* Actual size slider */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-xs font-semibold text-slate-500">Actual Size — drag to explore bonus tolerance</label>
            <span className="text-xs font-mono font-bold text-blue-600">Ø{actualSize.toFixed(3)}</span>
          </div>
          <input type="range"
            min={isInternal ? mmcSize : lmcSize}
            max={isInternal ? lmcSize : mmcSize}
            step={0.01} value={actualSize}
            onChange={e => setActualSize(+e.target.value)} className="w-full" />
          <div className="flex justify-between text-xs text-slate-400 mt-0.5">
            <span>MMC — no bonus</span>
            <span>LMC — max bonus +{Math.abs(lmcSize - mmcSize).toFixed(3)}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* Boundary visualization */}
          <div className="flex flex-col items-center">
            <div className="text-xs font-semibold text-slate-500 mb-2">Boundary Envelope View</div>
            <svg width="220" height="220" viewBox="-110 -110 220 220">
              {/* Resultant Condition */}
              <circle cx={0} cy={0} r={r(rc)}
                fill={isInternal ? '#bbf7d0' : '#fef9c3'} fillOpacity="0.5"
                stroke={isInternal ? '#16a34a' : '#ca8a04'} strokeWidth="1.5" strokeDasharray="5 3" />
              <text x={0} y={-r(rc) - 5} textAnchor="middle" fontSize="9" fill="#64748b">
                RC Ø{rc.toFixed(3)}
              </text>

              {/* LMC ring */}
              <circle cx={0} cy={0} r={r(lmcSize)}
                fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="4 3" />

              {/* Actual size ring (interactive) */}
              <circle cx={0} cy={0} r={r(actualSize)}
                fill="#bfdbfe" fillOpacity="0.3"
                stroke="#3b82f6" strokeWidth="2" />
              <text x={r(actualSize) + 3} y={5} fontSize="9" fill="#3b82f6" fontWeight="bold">
                Ø{actualSize.toFixed(2)}
              </text>

              {/* MMC ring */}
              <circle cx={0} cy={0} r={r(mmcSize)}
                fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" />

              {/* Virtual Condition — the critical boundary */}
              <circle cx={0} cy={0} r={r(vc)}
                fill={isInternal ? '#fecaca' : '#bbf7d0'} fillOpacity="0.5"
                stroke={isInternal ? '#dc2626' : '#16a34a'} strokeWidth="2" />
              <text x={0} y={r(vc) + 12} textAnchor="middle" fontSize="9"
                fill={isInternal ? '#dc2626' : '#16a34a'} fontWeight="bold">
                VC Ø{vc.toFixed(3)}
              </text>

              {/* Centre */}
              <circle cx={0} cy={0} r={3} fill="#475569" />

              {/* Legend */}
              {[
                { r: r(vc), label: 'Virtual Condition', color: isInternal ? '#dc2626' : '#16a34a' },
                { r: r(mmcSize), label: 'MMC', color: '#f59e0b' },
                { r: r(lmcSize), label: 'LMC', color: '#8b5cf6' },
                { r: r(rc), label: 'Resultant Condition', color: isInternal ? '#16a34a' : '#ca8a04' },
              ].map((l, i) => (
                <g key={l.label} transform={`translate(-106, ${-60 + i * 16})`}>
                  <line x1={0} y1={6} x2={14} y2={6} stroke={l.color} strokeWidth="1.5" strokeDasharray="4 2" />
                  <text x={17} y={10} fontSize="8" fill="#64748b">{l.label}: Ø{l.r * 2 / scale > 0 ? (l.r * 2 / scale).toFixed(2) : '–'}</text>
                </g>
              ))}
            </svg>
          </div>

          {/* Results table */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Boundary Calculations</div>
            {[
              { label: 'MMC size', value: `Ø${mmcSize.toFixed(3)}`, color: '#f59e0b' },
              { label: 'LMC size', value: `Ø${lmcSize.toFixed(3)}`, color: '#8b5cf6' },
              { label: 'Geometric tolerance @ MMC', value: `Ø${geomTol.toFixed(3)}`, color: '#64748b' },
              { label: isInternal ? 'Virtual Condition = MMC − tol' : 'Virtual Condition = MMC + tol',
                value: `Ø${vc.toFixed(3)}`, color: isInternal ? '#dc2626' : '#16a34a', bold: true },
              { label: isInternal ? 'Resultant Condition = LMC + tol' : 'Resultant Condition = LMC − tol',
                value: `Ø${rc.toFixed(3)}`, color: isInternal ? '#16a34a' : '#dc2626', bold: true },
              { label: `Allowed tol @ actual Ø${actualSize.toFixed(2)} (${modifier})`,
                value: `Ø${allowedTolAtActual.toFixed(3)}`, color: '#2563eb', bold: true },
            ].map((r, i) => (
              <div key={i} className="flex justify-between items-start py-1.5 border-b border-slate-100 last:border-0 gap-2">
                <span className="text-xs text-slate-500 leading-tight">{r.label}</span>
                <span className={`font-mono shrink-0 ${r.bold ? 'text-sm font-extrabold' : 'text-xs font-bold'}`}
                  style={{ color: r.color }}>{r.value}</span>
              </div>
            ))}

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800 leading-relaxed">
              <strong>Key insight:</strong> The Virtual Condition (Ø{vc.toFixed(3)}) is fixed — it is the gauge size your mating part must clear regardless of actual size. The Resultant Condition (Ø{rc.toFixed(3)}) sets the maximum possible void/protrusion.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
