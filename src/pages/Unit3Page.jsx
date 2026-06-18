import { useState } from 'react'
import MMCCalculator from '../components/simulations/MMCCalculator'

export default function Unit3Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-emerald-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-emerald-600 mb-1">Unit 3</div>
          <h1 className="text-2xl font-bold text-slate-800">How the Geometric System Works</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Position vs. plus/minus tolerancing, MMC/LMC/RFS modifiers in depth,
            and the principles of full geometric tolerancing.
          </p>
        </div>
      </div>

      {/* ── Section 1 ── */}
      <Section title="Plus/Minus Tolerancing Fails for Locating Surfaces">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            When you use plus/minus dimensions to locate a surface, you create a <strong>rectangular
            tolerance zone</strong>. The part is acceptable if it fits within a box. But whether a
            hole needs to mate with a cylindrical pin, a rectangular zone wastes tolerance — the
            corners of the box create more space than needed, yet the diagonal is tighter than intended.
          </p>
          <p>
            A position tolerance with a diameter symbol (Ø) creates a <strong>cylindrical tolerance
            zone</strong> — 57% more area than a square zone with the same stated value. The feature
            is allowed to be off-center in any direction by the same amount.
          </p>
        </div>
        <ToleranceZoneComparison />
      </Section>

      {/* ── Section 2 ── */}
      <Section title="How the Geometric Tolerancing System Works">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            The complete geometric tolerancing system requires three things working together:
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          {[
            {
              number: '1',
              title: 'Datum Reference Frame',
              body: 'A coordinate system established from datum features on the part. Provides a repeatable origin for all measurements.',
              color: '#3b82f6',
            },
            {
              number: '2',
              title: 'Basic Dimensions',
              body: 'Theoretically exact dimensions (boxed, no tolerance) that locate the true position of features within the DRF.',
              color: '#f59e0b',
            },
            {
              number: '3',
              title: 'Feature Control Frame',
              body: 'Specifies the geometric characteristic, tolerance zone size, modifier, and datum references for each feature.',
              color: '#10b981',
            },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full text-white text-sm font-bold flex items-center justify-center"
                  style={{ backgroundColor: item.color }}>
                  {item.number}
                </div>
                <div className="font-semibold text-sm text-slate-700">{item.title}</div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-600">
          Basic dimensions establish <em>where</em> the feature should be (no tolerance).
          The FCF establishes <em>how far off</em> it can be. Together they completely define
          the acceptable variation — reproducibly, across different manufacturing sites and inspection systems.
        </div>
      </Section>

      {/* ── Section 3: Modifiers ── */}
      <Section title="MMC, LMC, RFS — When to Use Each">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            The choice of modifier fundamentally changes what the tolerance means and how it can be inspected:
          </p>
        </div>
        <ModifierComparison />

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 mt-4">
          <strong>Guideline:</strong>{' '}
          Use <strong>MMC</strong> when the primary concern is assembly — ensuring parts fit together
          (fastener patterns, mating features). Use <strong>LMC</strong> when the primary concern is
          minimum wall thickness or material coverage. Use <strong>RFS</strong> when the geometric
          relationship must be maintained regardless of size (e.g., runout, functional coaxiality).
        </div>
      </Section>

      {/* ── Section 4: Interactive Calculator ── */}
      <Section title="Modifier Effect — Interactive Calculator">
        <p className="text-sm text-slate-500 mb-4">
          See the bonus tolerance difference between MMC and LMC modifiers for any feature size combination.
        </p>
        <MMCCalculator />
      </Section>

      {/* ── Section 5: Zero Tolerancing at MMC ── */}
      <Section title="Zero Position Tolerance at MMC">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            An extreme application of the MMC modifier: specify <code>⊕ Ø0 Ⓜ A B C</code>.
            At MMC, the feature must be perfectly on true position (zero tolerance). But as the
            feature departs from MMC, all the size variation becomes available as position tolerance.
          </p>
          <p>
            This means the designer is saying: "If the hole is exactly at MMC (smallest), it must
            be perfectly placed. Any extra size gets added as tolerance." This is the most
            manufacturing-friendly approach — the inspector either uses a go/no-go gage, or a
            virtual condition boundary check.
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-900">
          <strong>Virtual Condition boundary</strong> (covered in Unit 7): with zero tolerancing
          at MMC, the virtual condition equals the MMC size. The part is good if the feature stays
          within this boundary — regardless of actual size or position error.
        </div>
      </Section>

      {/* ── Workshop ── */}
      <Section title="Workshop Exercises">
        <ExerciseSet />
      </Section>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="scroll-mt-4">
      <h2 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">
        {title}
      </h2>
      {children}
    </section>
  )
}

/* ── Tolerance zone comparison ── */
function ToleranceZoneComparison() {
  const size = 0.5
  const halfSquare = 55
  const circleR = 55
  const diagR = Math.sqrt(2) * halfSquare

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center">
        <div className="text-xs font-semibold text-slate-500 mb-2">±0.25 Rectangular Zone</div>
        <svg width="160" height="160" viewBox="-80 -80 160 160">
          {/* Square zone */}
          <rect x={-halfSquare} y={-halfSquare} width={halfSquare*2} height={halfSquare*2}
            fill="#fecaca" fillOpacity="0.6" stroke="#ef4444" strokeWidth="2" strokeDasharray="5 3" />
          {/* Circle inscribed */}
          <circle cx="0" cy="0" r={halfSquare}
            fill="#bfdbfe" fillOpacity="0.4" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Diagonal */}
          <line x1={-halfSquare} y1={-halfSquare} x2={halfSquare} y2={halfSquare}
            stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
          <text x="0" y="4" textAnchor="middle" fontSize="9" fill="#64748b">center</text>
          {/* Dimension labels */}
          <text x={halfSquare + 8} y="4" fontSize="8" fill="#ef4444">±0.25</text>
          <text x="4" y={-halfSquare - 5} fontSize="8" fill="#ef4444">±0.25</text>
          <text x="28" y="-28" fontSize="8" fill="#94a3b8">diagonal</text>
          <text x="24" y="-20" fontSize="7" fill="#94a3b8">= 0.354</text>
        </svg>
        <div className="text-xs text-slate-500 text-center mt-2">
          Area = {(halfSquare * 2 * halfSquare * 2 * (0.5/55)**2).toFixed(4)} mm² (at scale)
        </div>
        <div className="text-xs font-semibold text-red-600 mt-1">
          Inconsistent: diagonal allows 0.354mm offset
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center">
        <div className="text-xs font-semibold text-slate-500 mb-2">Ø0.5 Cylindrical Zone</div>
        <svg width="160" height="160" viewBox="-80 -80 160 160">
          {/* The equivalent square zone (for comparison) */}
          <rect x={-halfSquare * 0.707} y={-halfSquare * 0.707}
            width={halfSquare * 0.707 * 2} height={halfSquare * 0.707 * 2}
            fill="#fecaca" fillOpacity="0.3" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 3" />
          {/* Cylindrical zone */}
          <circle cx="0" cy="0" r={circleR}
            fill="#bfdbfe" fillOpacity="0.6" stroke="#3b82f6" strokeWidth="2" />
          <line x1={-circleR} y1="0" x2={circleR} y2="0" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="0" y1={-circleR} x2="0" y2={circleR} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
          <text x="0" y="4" textAnchor="middle" fontSize="9" fill="#64748b">center</text>
          <text x={circleR + 4} y="4" fontSize="8" fill="#3b82f6">Ø0.5</text>
          {/* 57% more label */}
          <text x="0" y={circleR + 14} textAnchor="middle" fontSize="9" fill="#1d4ed8" fontWeight="600">
            57% more area
          </text>
        </svg>
        <div className="text-xs text-slate-500 text-center mt-2">
          Consistent: same offset in every direction
        </div>
        <div className="text-xs font-semibold text-green-600 mt-1">
          Correct: 0.25mm max offset in any direction
        </div>
      </div>
    </div>
  )
}

/* ── Modifier comparison table ── */
function ModifierComparison() {
  const rows = [
    {
      modifier: 'RFS (default)',
      symbol: '(none)',
      toleranceAtMmc: 'Stated value',
      toleranceAtLmc: 'Stated value',
      usedFor: 'Runout, orientation, when size irrelevant',
      color: '#64748b',
    },
    {
      modifier: 'MMC',
      symbol: 'Ⓜ',
      toleranceAtMmc: 'Stated value (minimum)',
      toleranceAtLmc: 'Stated + full bonus',
      usedFor: 'Assembly — fastener patterns, clearance fits',
      color: '#f59e0b',
    },
    {
      modifier: 'LMC',
      symbol: 'Ⓛ',
      toleranceAtLmc: 'Stated value (minimum)',
      toleranceAtMmc: 'Stated + full bonus',
      usedFor: 'Wall thickness control, press fits',
      color: '#10b981',
    },
  ]
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
          <tr>
            <th className="px-4 py-3 text-left">Modifier</th>
            <th className="px-4 py-3 text-center">Symbol</th>
            <th className="px-4 py-3 text-left">Tolerance Zone</th>
            <th className="px-4 py-3 text-left">Best Used For</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-700">{row.modifier}</td>
              <td className="px-4 py-3 text-center text-xl" style={{ color: row.color }}>{row.symbol}</td>
              <td className="px-4 py-3 text-slate-600 text-xs">
                <div>At MMC: {row.toleranceAtMmc}</div>
                <div>At LMC: {row.toleranceAtLmc}</div>
              </td>
              <td className="px-4 py-3 text-slate-500 text-xs">{row.usedFor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ── Workshop ── */
function ExerciseSet() {
  const exercises = [
    {
      question: 'Why does a position tolerance with a diameter symbol (Ø) provide more tolerance than an equivalent ±x/±y coordinate tolerance?',
      options: [
        'It uses a circular zone — 57% more area than a square with the same half-width',
        'It applies bonus tolerance automatically',
        'It doesn\'t require datum references',
        'It uses a rectangular zone centered on the true position',
      ],
      answer: 'It uses a circular zone — 57% more area than a square with the same half-width',
      explanation: 'A ±0.25 rectangular zone has area = 0.5×0.5 = 0.25mm². A Ø0.5 circular zone has area = π×0.25² ≈ 0.196mm². Actually the cylindrical zone gives EQUAL tolerance in all directions rather than more area — the key benefit is consistency not more area. The ±x/±y zone allows 0.354mm in the diagonal direction with only 0.25mm in straight directions.',
    },
    {
      question: 'What three elements are required for a complete geometric tolerancing system?',
      options: [
        'Datum Reference Frame + Basic Dimensions + Feature Control Frame',
        'Tolerance + Material + Hardness',
        'Primary Datum + Secondary Datum + Tertiary Datum',
        'MMC + LMC + RFS modifiers',
      ],
      answer: 'Datum Reference Frame + Basic Dimensions + Feature Control Frame',
      explanation: 'The DRF establishes the coordinate system (the "where from"), basic dimensions establish the exact true position (the "where to"), and the FCF establishes the allowable deviation (the "how far off").',
    },
    {
      question: 'When should you use the MMC modifier on a position tolerance?',
      options: [
        'When the primary concern is ensuring the feature\'s geometric relationship regardless of size',
        'When the primary concern is assembly — ensuring mating parts always fit together',
        'When measuring with a CMM',
        'When the feature has no datum reference',
      ],
      answer: 'When the primary concern is assembly — ensuring mating parts always fit together',
      explanation: 'MMC is the assembly modifier. At MMC (worst assembly condition), the tolerance is at its minimum (stated value). As features depart from MMC (more clearance), bonus tolerance is available. This is appropriate for fastener patterns, pin/hole assemblies, and any feature where function depends on assembly.',
    },
  ]
  const [answers, setAnswers] = useState({})
  const [revealed, setRevealed] = useState({})

  return (
    <div className="space-y-4">
      {exercises.map((ex, i) => {
        const isRevealed = revealed[i]
        const userAnswer = answers[i]
        return (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-600 text-white
                              text-xs font-bold flex items-center justify-center">{i + 1}</div>
              <div className="flex-1 space-y-3">
                <div className="text-sm font-medium text-slate-700">{ex.question}</div>
                <div className="flex flex-col gap-2">
                  {ex.options.map((opt, j) => (
                    <button key={j} disabled={isRevealed}
                      onClick={() => setAnswers(p => ({ ...p, [i]: opt }))}
                      className={`text-left px-3 py-2 text-xs rounded-lg border transition-all
                        ${isRevealed && opt === ex.answer ? 'bg-green-100 border-green-400 text-green-800'
                          : isRevealed && opt === userAnswer ? 'bg-red-100 border-red-300 text-red-800'
                          : userAnswer === opt ? 'bg-blue-50 border-blue-400 text-blue-800'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'}`}>
                      {opt}
                    </button>
                  ))}
                </div>
                {!isRevealed && (
                  <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))}
                    className="text-xs text-emerald-600 hover:underline">Reveal answer</button>
                )}
                {isRevealed && (
                  <div className="text-xs p-3 bg-slate-50 rounded-lg text-slate-600">
                    <strong>Answer: {ex.answer}</strong><br />{ex.explanation}
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
