/**
 * FCFBuilder — interactive Feature Control Frame builder.
 *
 * Step 1: Pick a GD&T characteristic symbol
 * Step 2: Configure tolerance (Ø, value, modifier)
 * Step 3: Add datum references (up to 3)
 *
 * Output: Live SVG FCF + plain-English interpretation
 */

import { useState } from 'react'
import { gdtSymbols, CATEGORIES } from '../../data/symbols'
import GDTSymbolSVG from '../ui/GDTSymbolSVG'
import FCFDisplay from '../ui/FCFDisplay'

const MODIFIERS = [
  { value: 'rfs', label: 'RFS', desc: 'Regardless of Feature Size (default)', color: '#64748b' },
  { value: 'mmc', label: 'Ⓜ MMC', desc: 'Maximum Material Condition', color: '#f59e0b' },
  { value: 'lmc', label: 'Ⓛ LMC', desc: 'Least Material Condition', color: '#10b981' },
]

const DATUM_LETTERS = ['', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']

function generateInterpretation({ symbol, isDiameter, tolerance, modifier, datums }) {
  if (!symbol) return ''
  const sym = gdtSymbols.find(s => s.id === symbol)
  if (!sym) return ''

  const valStr = tolerance || '?'
  const diamStr = isDiameter ? 'Ø' : ''
  const validDatums = datums.filter(d => d.ref.trim() !== '')

  const datumStr = validDatums.length === 0
    ? ''
    : validDatums.length === 1
    ? ` relative to Datum ${validDatums[0].ref}`
    : validDatums.length === 2
    ? ` relative to Datums ${validDatums[0].ref} and ${validDatums[1].ref}`
    : ` relative to Datums ${validDatums[0].ref}, ${validDatums[1].ref}, and ${validDatums[2].ref}`

  const modStr = modifier === 'mmc'
    ? ' — bonus tolerance increases as feature departs from MMC'
    : modifier === 'lmc'
    ? ' — bonus tolerance increases as feature departs from LMC'
    : ' (regardless of feature size)'

  const interpretations = {
    straightness:
      isDiameter
        ? `The axis of this feature must lie within a ${diamStr}${valStr} mm cylindrical tolerance zone${modStr}.`
        : `Each longitudinal line element of the surface must lie within two parallel lines ${valStr} mm apart.`,
    flatness:
      `The entire surface must lie between two parallel planes ${valStr} mm apart. No datum is required — this is a pure form control.`,
    circularity:
      `Each circular cross-section must lie within an annular zone with a radial width of ${valStr} mm. Applied independently to each cross-section.`,
    cylindricity:
      `The entire cylindrical surface must lie between two coaxial cylinders with a radial separation of ${valStr} mm. Controls straightness, roundness, and taper simultaneously.`,
    profile_line:
      `Each cross-sectional line element must lie within a zone bounded by two offset curves ${valStr} mm apart, centered on the true profile${datumStr}.`,
    profile_surface:
      `The entire surface must lie within a zone bounded by two offset surfaces ${valStr} mm apart, centered on the true profile${datumStr}.`,
    angularity:
      `The surface or axis must lie within two parallel planes ${valStr} mm apart${datumStr}, oriented at the specified basic angle${modStr}.`,
    perpendicularity:
      isDiameter
        ? `The axis must lie within a ${diamStr}${valStr} mm cylindrical tolerance zone perpendicular to${datumStr}${modStr}.`
        : `The surface must lie between two parallel planes ${valStr} mm apart, perpendicular to${datumStr}.`,
    parallelism:
      isDiameter
        ? `The axis must lie within a ${diamStr}${valStr} mm cylindrical tolerance zone parallel to${datumStr}${modStr}.`
        : `The surface must lie between two parallel planes ${valStr} mm apart, parallel to${datumStr}.`,
    position:
      `The axis/center plane must lie within a ${diamStr}${valStr} mm tolerance zone located at true position${datumStr}${modStr}.`,
    concentricity:
      `⚠ Deprecated in ASME Y14.5-2018. The median points must lie within a ${diamStr}${valStr} mm cylindrical zone coaxial with${datumStr}. Consider using Position or Runout instead.`,
    symmetry:
      `⚠ Deprecated in ASME Y14.5-2018. The median points must lie between two parallel planes ${valStr} mm apart, centered on${datumStr}. Consider using Position instead.`,
    circular_runout:
      `At each circular cross-section, the indicator reading (FIM) must not exceed ${valStr} mm when the part rotates 360° about${datumStr}.`,
    total_runout:
      `Over the entire surface, the indicator reading (FIM) must not exceed ${valStr} mm when the part rotates 360° about${datumStr}. Controls roundness, straightness, taper, and coaxiality.`,
  }

  return interpretations[symbol] || `The feature must conform to a ${diamStr}${valStr} mm tolerance zone${datumStr}${modStr}.`
}

export default function FCFBuilder() {
  const [symbol, setSymbol]       = useState('')
  const [isDiameter, setIsDiameter] = useState(false)
  const [tolerance, setTolerance]   = useState('0.5')
  const [modifier, setModifier]     = useState('rfs')
  const [datums, setDatums] = useState([
    { ref: '', modifier: 'rfs' },
    { ref: '', modifier: 'rfs' },
    { ref: '', modifier: 'rfs' },
  ])

  const selectedSym = gdtSymbols.find(s => s.id === symbol)

  const interpretation = generateInterpretation({ symbol, isDiameter, tolerance, modifier, datums })

  const setDatumRef = (i, ref) =>
    setDatums(prev => prev.map((d, idx) => idx === i ? { ...d, ref } : d))
  const setDatumMod = (i, mod) =>
    setDatums(prev => prev.map((d, idx) => idx === i ? { ...d, modifier: mod } : d))

  // Group symbols by category for display
  const byCategory = Object.keys(CATEGORIES).map(key => ({
    cat: CATEGORIES[key],
    syms: gdtSymbols.filter(s => s.category === key.toLowerCase()),
  }))

  return (
    <div className="space-y-6">

      {/* ── Step 1: Symbol picker ── */}
      <div>
        <SectionLabel number="1" label="Choose Geometric Characteristic" />
        <div className="space-y-3">
          {byCategory.map(({ cat, syms }) => (
            <div key={cat.id}>
              <div
                className="text-xs font-semibold uppercase tracking-wider mb-1.5 px-1"
                style={{ color: cat.color }}
              >
                {cat.label}
              </div>
              <div className="flex flex-wrap gap-2">
                {syms.map(sym => (
                  <button
                    key={sym.id}
                    title={sym.name + (sym.deprecated ? ' (deprecated)' : '')}
                    onClick={() => {
                      setSymbol(sym.id)
                      // Auto-set diameter for cylindrical controls
                      if (['position', 'perpendicularity', 'concentricity'].includes(sym.id)) {
                        setIsDiameter(true)
                      }
                      // Form controls never need datums
                      if (['flatness', 'circularity', 'cylindricity'].includes(sym.id)) {
                        setDatums([{ ref: '', modifier: 'rfs' }, { ref: '', modifier: 'rfs' }, { ref: '', modifier: 'rfs' }])
                      }
                    }}
                    className={`
                      relative flex flex-col items-center gap-1 px-3 py-2.5 rounded-lg border-2
                      transition-all duration-150 min-w-[72px]
                      ${symbol === sym.id
                        ? 'border-blue-500 bg-blue-50 shadow-md shadow-blue-100'
                        : 'border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50'}
                      ${sym.deprecated ? 'opacity-50' : ''}
                    `}
                  >
                    <GDTSymbolSVG
                      id={sym.id}
                      size={26}
                      color={symbol === sym.id ? '#3b82f6' : '#475569'}
                    />
                    <span className={`text-[10px] text-center leading-tight font-medium
                      ${symbol === sym.id ? 'text-blue-600' : 'text-slate-500'}`}>
                      {sym.name.replace('Profile of a ', 'Profile\n').replace(' (Roundness)', '')}
                    </span>
                    {sym.deprecated && (
                      <span className="absolute -top-1 -right-1 bg-amber-400 text-[8px] font-bold rounded-full px-1 text-white">
                        2009
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Step 2: Tolerance ── */}
      <div>
        <SectionLabel number="2" label="Define Tolerance" />
        <div className="flex flex-wrap items-end gap-4 bg-white p-4 rounded-xl border border-slate-200">

          {/* Diameter toggle */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Tolerance Zone Shape
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setIsDiameter(false)}
                className={`px-3 py-1.5 text-sm rounded-lg border font-mono transition-colors
                  ${!isDiameter
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-600 border-slate-300 hover:border-slate-500'}`}
              >
                No Ø
              </button>
              <button
                onClick={() => setIsDiameter(true)}
                className={`px-3 py-1.5 text-sm rounded-lg border font-mono transition-colors
                  ${isDiameter
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-600 border-slate-300 hover:border-slate-500'}`}
              >
                Ø cylinder
              </button>
            </div>
          </div>

          {/* Tolerance value */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Tolerance Value (mm)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={tolerance}
              onChange={e => setTolerance(e.target.value)}
              className="w-28 px-3 py-1.5 text-sm font-mono border border-slate-300 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Modifier */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Material Condition Modifier
            </label>
            <div className="flex gap-2">
              {MODIFIERS.map(m => (
                <button
                  key={m.value}
                  title={m.desc}
                  onClick={() => setModifier(m.value)}
                  className={`px-3 py-1.5 text-sm rounded-lg border font-medium transition-colors
                    ${modifier === m.value
                      ? 'text-white border-transparent'
                      : 'bg-white text-slate-600 border-slate-300 hover:border-slate-500'}`}
                  style={modifier === m.value ? { backgroundColor: m.color, borderColor: m.color } : {}}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Step 3: Datums ── */}
      <div>
        <SectionLabel number="3" label="Add Datum References (optional)" />
        <div className="flex flex-wrap gap-3 bg-white p-4 rounded-xl border border-slate-200">
          {datums.map((d, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-500">
                {['Primary', 'Secondary', 'Tertiary'][i]} Datum
              </label>
              <div className="flex gap-2 items-center">
                <select
                  value={d.ref}
                  onChange={e => setDatumRef(i, e.target.value)}
                  disabled={i > 0 && datums[i - 1].ref === ''}
                  className="px-2 py-1.5 text-sm font-mono border border-slate-300 rounded-lg
                             bg-amber-50 font-bold focus:outline-none focus:ring-2 focus:ring-amber-400
                             disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {DATUM_LETTERS.map(l => (
                    <option key={l} value={l}>{l || '—'}</option>
                  ))}
                </select>
                {d.ref !== '' && (
                  <select
                    value={d.modifier}
                    onChange={e => setDatumMod(i, e.target.value)}
                    className="px-2 py-1.5 text-xs border border-slate-300 rounded-lg
                               focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="rfs">RFS</option>
                    <option value="mmc">Ⓜ MMC</option>
                    <option value="lmc">Ⓛ LMC</option>
                  </select>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Live FCF Output ── */}
      {symbol && (
        <div className="bg-white rounded-xl border-2 border-slate-200 p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">Feature Control Frame</h3>

          {/* FCF rendering */}
          <div className="flex items-center gap-4 flex-wrap">
            <FCFDisplay
              symbol={symbol}
              isDiameter={isDiameter}
              tolerance={tolerance}
              modifier={modifier}
              datums={datums}
              scale={1.4}
            />
          </div>

          {/* Symbol info */}
          {selectedSym && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <InfoChip label="Category" value={selectedSym.category.toUpperCase()} />
              <InfoChip label="Datum Required" value={selectedSym.datumRequired ? 'Yes' : 'No (form control)'} />
              <InfoChip label="Tolerance Zone" value={selectedSym.toleranceZone} />
            </div>
          )}

          {/* Interpretation */}
          <div className={`rounded-lg p-4 text-sm leading-relaxed
            ${selectedSym?.deprecated
              ? 'bg-amber-50 border border-amber-200 text-amber-900'
              : 'bg-blue-50 border border-blue-100 text-blue-900'}`}>
            <div className="font-semibold mb-1 text-xs uppercase tracking-wide opacity-70">
              Reading this FCF:
            </div>
            {interpretation}
          </div>
        </div>
      )}

      {!symbol && (
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-8
                        text-center text-slate-400 text-sm">
          ← Select a geometric characteristic symbol to begin
        </div>
      )}
    </div>
  )
}

function SectionLabel({ number, label }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white
                       text-xs font-bold flex items-center justify-center">
        {number}
      </span>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
    </div>
  )
}

function InfoChip({ label, value }) {
  return (
    <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-200">
      <div className="text-slate-400 mb-0.5">{label}</div>
      <div className="font-medium text-slate-700">{value}</div>
    </div>
  )
}
