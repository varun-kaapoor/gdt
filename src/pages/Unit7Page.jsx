import { useState } from 'react'
import VirtualConditionCalc from '../components/simulations/VirtualConditionCalc'

export default function Unit7Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-slate-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-slate-500 mb-1">Unit 7</div>
          <h1 className="text-2xl font-bold text-slate-800">Virtual Condition & Material Boundary Modifiers</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Understand Virtual Condition, Inner and Outer Material Boundaries, and the
            datum modifiers MMB (Maximum Material Boundary) and RMB (Regardless of Material Boundary).
            These concepts govern how datum features are simulated during inspection.
          </p>
        </div>
      </div>

      <Section title="Virtual Condition & Material Boundaries">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            <strong>Virtual Condition (VC)</strong> is the worst-case mating boundary of a feature — the
            perfect envelope that a mating part must clear. It combines the size limit and the geometric
            tolerance.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="font-bold text-red-700 mb-1">Internal Feature (Hole)</div>
              <div className="font-mono text-sm text-red-600 mb-2">VC = MMC − geom. tolerance</div>
              <div className="text-xs text-red-700">Smallest at worst case. A pin must fit through this boundary.</div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="font-bold text-green-700 mb-1">External Feature (Pin/Shaft)</div>
              <div className="font-mono text-sm text-green-600 mb-2">VC = MMC + geom. tolerance</div>
              <div className="text-xs text-green-700">Largest at worst case. Must fit through a hole of this boundary.</div>
            </div>
          </div>
          <p>
            The <strong>Inner Material Boundary (IMB)</strong> is the smallest boundary a feature can
            produce. The <strong>Outer Material Boundary (OMB)</strong> is the largest boundary.
            For a hole at MMC with position tolerance: IMB = VC = MMC − tolerance.
          </p>
        </div>
        <BoundaryTable />
      </Section>

      <Section title="Interactive Virtual Condition Calculator">
        <p className="text-sm text-slate-500 mb-4">
          Select hole or pin, enter size limits and geometric tolerance to calculate virtual condition,
          inner/outer boundaries, and see the boundary visualization.
        </p>
        <VirtualConditionCalc />
      </Section>

      <Section title="Datum Modifier: RMB vs MMB">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            When a datum feature of size is referenced in an FCF, a datum modifier specifies how
            the True Geometric Counterpart (TGC) engages the datum feature:
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
            <div className="font-bold text-slate-700">RMB — Regardless of Material Boundary</div>
            <div className="text-xs text-slate-500 bg-slate-50 rounded px-2 py-1 font-mono">Implied default (no symbol)</div>
            <div className="text-sm text-slate-600 leading-relaxed">
              The TGC expands/collapses to make <em>maximum contact</em> with the datum feature.
              The DRF is centered on the datum feature — no shift allowed.
            </div>
            <div className="text-xs text-slate-500">
              <strong>Use when:</strong> Precision alignment required — bearings, journals, pilots,
              dowel pins, assembly stack-ups where position must be tight.
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
            <div className="font-bold text-slate-700">MMB — Maximum Material Boundary</div>
            <div className="text-xs text-amber-600 bg-amber-50 rounded px-2 py-1 font-mono">Symbol: Ⓜ on datum reference</div>
            <div className="text-sm text-slate-600 leading-relaxed">
              The TGC is <em>fixed at the MMB size</em>. As the datum feature departs from MMB,
              the part is allowed to shift/displace within the TGC confines — <strong>datum feature shift</strong>.
            </div>
            <div className="text-xs text-slate-500">
              <strong>Use when:</strong> Clearance condition — sloppy clearance holes, adjustable
              mounts, parts that can self-center in assembly.
            </div>
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-900 mt-4">
          <strong>Datum Feature Shift</strong> = MMB size − Actual Mating Size (AMS). When shift
          is available, the datum feature can displace within the TGC, potentially accepting parts
          that would otherwise fail. This is additional "bonus" tolerance at the datum level.
        </div>
      </Section>

      <Section title="Calculating Maximum Material Boundary (MMB)">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            The MMB depends on the feature's own size tolerance AND its relationship to higher-precedence
            datums:
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-sm text-slate-700 mb-2">Internal Feature of Size (Hole)</div>
            <div className="font-mono text-xs bg-slate-50 p-2 rounded mb-2">MMB = MMC − geometric tol to higher datums</div>
            <div className="text-xs text-slate-500">
              Example: Hole MMC = Ø25.1, perpendicularity to datum A = Ø0.2 at MMC<br />
              MMB = 25.1 − 0.2 = <strong>Ø24.9 MMB</strong>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-sm text-slate-700 mb-2">External Feature of Size (Pin)</div>
            <div className="font-mono text-xs bg-slate-50 p-2 rounded mb-2">MMB = MMC + geometric tol to higher datums</div>
            <div className="text-xs text-slate-500">
              Example: Shaft MMC = Ø12.1, position to higher datums = Ø0.4<br />
              MMB = 12.1 + 0.4 = <strong>Ø12.5 MMB</strong>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Workshop Exercises">
        <ExerciseSet />
      </Section>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="scroll-mt-4">
      <h2 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">{title}</h2>
      {children}
    </section>
  )
}

function BoundaryTable() {
  const rows = [
    { feat: 'Internal (Hole)', boundary: 'Inner', atMMC: 'VC = MMC − tol', atLMC: 'LMB = LMC + tol', use: 'Mating pin must clear' },
    { feat: 'Internal (Hole)', boundary: 'Outer', atMMC: 'MMB = LMC + tol (surface)', atLMC: 'LMC − tol (theoretical)', use: 'Maximum expansion' },
    { feat: 'External (Pin)', boundary: 'Inner', atMMC: 'LMB = LMC − tol (theoretical)', atLMC: 'Minimum material', use: 'Minimum wall/size' },
    { feat: 'External (Pin)', boundary: 'Outer', atMMC: 'VC = MMC + tol', atLMC: 'LMC − tol', use: 'Mating hole must clear' },
  ]
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-xs">
        <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
          <tr>
            <th className="px-3 py-2.5 text-left">Feature</th>
            <th className="px-3 py-2.5 text-left">Boundary</th>
            <th className="px-3 py-2.5 text-left">At MMC</th>
            <th className="px-3 py-2.5 text-left">At LMC</th>
            <th className="px-3 py-2.5 text-left">Use</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50">
              <td className="px-3 py-2.5 font-medium text-slate-700">{row.feat}</td>
              <td className="px-3 py-2.5 text-slate-500">{row.boundary}</td>
              <td className="px-3 py-2.5 font-mono text-slate-600">{row.atMMC}</td>
              <td className="px-3 py-2.5 font-mono text-slate-600">{row.atLMC}</td>
              <td className="px-3 py-2.5 text-slate-400">{row.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ExerciseSet() {
  const exercises = [
    {
      question: 'A hole has MMC = Ø12.0mm and a position tolerance of Ø0.4mm at MMC. What is the Virtual Condition?',
      options: ['Ø12.4mm', 'Ø11.6mm', 'Ø12.0mm', 'Ø11.2mm'],
      answer: 'Ø11.6mm',
      explanation: 'For a hole (internal feature): VC = MMC − geometric tolerance = 12.0 − 0.4 = Ø11.6mm. A pin of this size at true position must always fit through the hole.',
    },
    {
      question: 'What is the default datum modifier when no symbol is shown on a datum reference for a feature of size?',
      options: ['MMB', 'LMB', 'RMB — Regardless of Material Boundary', 'BSC — Basic'],
      answer: 'RMB — Regardless of Material Boundary',
      explanation: 'RMB is the default. It requires the TGC to expand/collapse to maximum contact with the datum feature, centering the DRF on the feature. No datum feature shift is available.',
    },
    {
      question: 'Datum feature shift occurs when:',
      options: [
        'The datum feature is smaller than MMC',
        'The datum feature is at MMB and the TGC is fixed',
        'The datum feature departs from MMB when the datum is referenced at MMB (Ⓜ)',
        'The feature control frame has an RFS modifier',
      ],
      answer: 'The datum feature departs from MMB when the datum is referenced at MMB (Ⓜ)',
      explanation: 'When a datum is referenced at MMB, the TGC is fixed at the MMB size. As the actual datum feature departs from MMB (e.g. the hole grows larger than MMB), the part can shift within the TGC. Shift amount = MMB − actual mating size.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</div>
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
                {!isRevealed && <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))} className="text-xs text-slate-500 hover:underline">Reveal answer</button>}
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
