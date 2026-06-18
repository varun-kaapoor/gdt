/**
 * MMCCalculator — interactive MMC/LMC bonus tolerance calculator.
 *
 * Shows how the position tolerance zone grows as a feature departs
 * from its Maximum or Least Material Condition.
 */

import { useState, useMemo } from 'react'

export default function MMCCalculator() {
  const [featureType, setFeatureType] = useState('hole')   // 'hole' | 'pin'
  const [mmc, setMmc]                 = useState(11.7)     // MMC size
  const [lmc, setLmc]                 = useState(12.3)     // LMC size
  const [statedTol, setStatedTol]     = useState(0.6)      // tolerance at MMC
  const [modifier, setModifier]       = useState('mmc')    // 'mmc' | 'lmc'
  const [actualSize, setActualSize]   = useState(11.7)

  // Validate: hole → MMC = smallest; pin → MMC = largest
  const mmcLabel = featureType === 'hole' ? 'Smallest (MMC)' : 'Largest (MMC)'
  const lmcLabel = featureType === 'hole' ? 'Largest (LMC)'  : 'Smallest (LMC)'

  // Bonus tolerance calculation
  const computeTolerance = (size) => {
    if (modifier === 'mmc') {
      const bonus = Math.abs(size - mmc)
      return Math.min(statedTol + bonus, statedTol + Math.abs(lmc - mmc))
    } else {
      const bonus = Math.abs(size - lmc)
      return Math.min(statedTol + bonus, statedTol + Math.abs(lmc - mmc))
    }
  }

  const bonusTol  = Math.abs(actualSize - (modifier === 'mmc' ? mmc : lmc))
  const totalTol  = statedTol + bonusTol
  const maxTol    = statedTol + Math.abs(lmc - mmc)

  // Clamp actualSize to [min(mmc,lmc), max(mmc,lmc)]
  const sizeMin = Math.min(mmc, lmc)
  const sizeMax = Math.max(mmc, lmc)

  // Build table rows
  const steps = useMemo(() => {
    const n = 8
    const rows = []
    for (let i = 0; i <= n; i++) {
      const size = sizeMin + (i / n) * (sizeMax - sizeMin)
      rows.push({ size: +size.toFixed(3), tol: +computeTolerance(size).toFixed(3) })
    }
    return rows
  }, [mmc, lmc, statedTol, modifier])

  // Visual circle sizes
  const MAX_R = 64
  const statedR = (statedTol / maxTol) * MAX_R
  const totalR  = (totalTol  / maxTol) * MAX_R

  const isPassing = true // (no actual position given — just illustrative)

  return (
    <div className="space-y-6">

      {/* Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Configuration</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

          {/* Feature type */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Feature Type</label>
            <div className="flex gap-2">
              {['hole', 'pin'].map(t => (
                <button
                  key={t}
                  onClick={() => setFeatureType(t)}
                  className={`flex-1 py-2 text-sm rounded-lg border font-medium transition-colors
                    ${featureType === t
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-600 border-slate-300 hover:border-blue-400'}`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* MMC */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              {mmcLabel} Size (mm)
            </label>
            <input
              type="number" step="0.1" value={mmc}
              onChange={e => {
                setMmc(+e.target.value)
                setActualSize(+e.target.value)
              }}
              className="w-full px-3 py-1.5 text-sm font-mono border border-slate-300 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* LMC */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              {lmcLabel} Size (mm)
            </label>
            <input
              type="number" step="0.1" value={lmc}
              onChange={e => setLmc(+e.target.value)}
              className="w-full px-3 py-1.5 text-sm font-mono border border-slate-300 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Stated tolerance */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Stated Position Tolerance (mm)
            </label>
            <input
              type="number" step="0.1" min="0" value={statedTol}
              onChange={e => setStatedTol(+e.target.value)}
              className="w-full px-3 py-1.5 text-sm font-mono border border-slate-300 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Modifier */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">Modifier</label>
            <div className="flex gap-2">
              {[
                { v: 'mmc', label: 'Ⓜ MMC', color: '#f59e0b' },
                { v: 'lmc', label: 'Ⓛ LMC', color: '#10b981' },
              ].map(m => (
                <button
                  key={m.v}
                  onClick={() => setModifier(m.v)}
                  className={`flex-1 py-2 text-sm rounded-lg border font-medium transition-colors
                    ${modifier === m.v ? 'text-white border-transparent' : 'bg-white text-slate-600 border-slate-300 hover:border-slate-500'}`}
                  style={modifier === m.v ? { backgroundColor: m.color } : {}}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive slider */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-1">
          Drag to Change Actual Feature Size
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Watch the tolerance zone expand as the feature departs from {modifier.toUpperCase()}
        </p>

        <div className="flex gap-8 items-start flex-wrap">

          {/* Slider */}
          <div className="flex-1 min-w-[200px]">
            <div className="flex justify-between text-xs font-mono text-slate-500 mb-1">
              <span>{sizeMin.toFixed(2)}</span>
              <span className="font-bold text-slate-700">Actual: {actualSize.toFixed(3)} mm</span>
              <span>{sizeMax.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={sizeMin}
              max={sizeMax}
              step={0.001}
              value={actualSize}
              onChange={e => setActualSize(+e.target.value)}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>MMC = {mmc.toFixed(2)}</span>
              <span>LMC = {lmc.toFixed(2)}</span>
            </div>

            {/* Result chips */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              <ResultChip label="Stated Tol" value={`Ø ${statedTol.toFixed(3)}`} color="slate" />
              <ResultChip label="Bonus Tol"  value={`+ ${bonusTol.toFixed(3)}`}  color="amber" />
              <ResultChip label="Total Tol"  value={`Ø ${totalTol.toFixed(3)}`}  color="blue" />
            </div>
          </div>

          {/* Visual tolerance zone */}
          <div className="flex flex-col items-center gap-2">
            <div className="text-xs font-medium text-slate-500">Tolerance Zone</div>
            <svg width={MAX_R * 2 + 30} height={MAX_R * 2 + 30}>
              {/* Max possible zone (faint) */}
              <circle
                cx={MAX_R + 15} cy={MAX_R + 15} r={MAX_R}
                fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="4 3"
              />
              {/* Stated tolerance zone */}
              <circle
                cx={MAX_R + 15} cy={MAX_R + 15} r={statedR}
                fill="#bfdbfe" fillOpacity="0.5"
                stroke="#3b82f6" strokeWidth="1.5"
              />
              {/* Total (with bonus) tolerance zone */}
              <circle
                cx={MAX_R + 15} cy={MAX_R + 15} r={totalR}
                fill="#fef3c7" fillOpacity="0.6"
                stroke="#f59e0b" strokeWidth="2"
              />
              {/* Center crosshair */}
              <line x1={MAX_R + 15 - 6} y1={MAX_R + 15} x2={MAX_R + 15 + 6} y2={MAX_R + 15} stroke="#64748b" strokeWidth="1.5" />
              <line x1={MAX_R + 15} y1={MAX_R + 15 - 6} x2={MAX_R + 15} y2={MAX_R + 15 + 6} stroke="#64748b" strokeWidth="1.5" />
              {/* Labels */}
              <text x={MAX_R + 15 + statedR + 3} y={MAX_R + 14} fontSize="9" fill="#3b82f6" fontFamily="monospace">
                stated
              </text>
              <text x={MAX_R + 15 + totalR + 3} y={MAX_R + 19} fontSize="9" fill="#f59e0b" fontFamily="monospace">
                total
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Full table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-700">Bonus Tolerance Table</h3>
          <span className="text-xs text-slate-400">
            Applied {modifier.toUpperCase()} modifier
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
              <tr>
                <th className="px-4 py-2 text-left">Size (mm)</th>
                <th className="px-4 py-2 text-center">Bonus Tol (mm)</th>
                <th className="px-4 py-2 text-center">Total Pos Tol Ø (mm)</th>
                <th className="px-4 py-2 text-center">Bar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {steps.map((row, i) => {
                const isCurrent = Math.abs(row.size - actualSize) < (sizeMax - sizeMin) / 14
                const bonus = +(row.tol - statedTol).toFixed(3)
                const pct = (row.tol / maxTol) * 100
                const isMmc = row.size === mmc
                const isLmc = row.size === lmc
                return (
                  <tr
                    key={i}
                    className={isCurrent ? 'bg-blue-50 font-semibold' : 'hover:bg-slate-50'}
                  >
                    <td className="px-4 py-2 font-mono text-slate-700">
                      {row.size.toFixed(2)}
                      {isMmc && <span className="ml-2 text-[10px] bg-amber-100 text-amber-700 px-1.5 rounded font-bold">MMC</span>}
                      {isLmc && <span className="ml-2 text-[10px] bg-green-100 text-green-700 px-1.5 rounded font-bold">LMC</span>}
                    </td>
                    <td className="px-4 py-2 font-mono text-center text-amber-600">+{bonus.toFixed(3)}</td>
                    <td className="px-4 py-2 font-mono text-center text-blue-600">{row.tol.toFixed(3)}</td>
                    <td className="px-4 py-2">
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden w-24">
                        <div
                          className="h-full bg-blue-400 rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Key insight box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-900">
        <div className="font-semibold mb-1">Key Insight</div>
        The {modifier.toUpperCase()} modifier allows the position tolerance to <strong>grow</strong>{' '}
        by the same amount the feature departs from its {modifier.toUpperCase()} size.
        Maximum possible tolerance = <strong>Ø {maxTol.toFixed(3)} mm</strong> (at the feature's{' '}
        {modifier === 'mmc' ? 'LMC' : 'MMC'} size). This is called <em>bonus tolerance</em>.
      </div>
    </div>
  )
}

function ResultChip({ label, value, color }) {
  const colors = {
    slate: 'bg-slate-50 text-slate-700 border-slate-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    blue:  'bg-blue-50 text-blue-700 border-blue-200',
  }
  return (
    <div className={`rounded-lg border p-2 text-center ${colors[color]}`}>
      <div className="text-[10px] opacity-60 uppercase tracking-wide">{label}</div>
      <div className="font-mono font-bold text-sm">{value}</div>
    </div>
  )
}
