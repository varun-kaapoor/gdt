import { useState } from 'react'

export default function Unit10Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-rose-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-rose-600 mb-1">Unit 10</div>
          <h1 className="text-2xl font-bold text-slate-800">Advanced Datum Concepts</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Patterns of holes as datum features, datum center planes, constrained degrees of
            freedom in complex setups, and establishing multiple (local + global) datum reference
            frames on the same part.
          </p>
        </div>
      </div>

      <Section title="Pattern of Holes as a Datum Feature">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            A <strong>pattern of holes</strong> may be used as a datum feature. The pattern creates
            multiple TGC pins simultaneously. Together they constrain the required degrees of freedom
            based on how many holes and their spacing.
          </p>
          <p>
            The TGC for a 4-hole pattern modified at MMB creates four fixed-location pins at the MMB
            size. The pattern's "best fit" alignment to these pins establishes the origin of the DRF.
          </p>
        </div>
        <PatternHolesDiagram />
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 mt-4">
          <strong>Paper Gage Method:</strong> If a hole is out of position when measured from one
          origin but falls in tolerance when all holes are best-fit aligned, the paper gage method
          can demonstrate acceptance. The DRF origin shifts to the best-fit center of the pattern.
          Shift amount = difference between MMB and actual mating envelope of the pattern.
        </div>
      </Section>

      <Section title="Datum Center Planes">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            A <strong>datum center plane</strong> is established from outside widths or slots of a part.
            These two outside surfaces create center planes that keep tolerance zones symmetrical about
            the outside shape — consistent with how the part fits in its mating pocket.
          </p>
          <p>
            When datum center planes B and C are used as secondary and tertiary datums, the basic
            dimensions originate from the intersection of the datum planes, and tolerance zones are
            implied centered on the part centerlines.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs font-semibold text-slate-500 mb-3">Center Plane DRF example — Switch Cover</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {[
              { datum: 'A', type: 'Back face (plane)', role: 'Primary — establishes Z datum plane', color: '#3b82f6' },
              { datum: 'B', type: 'Long outside width (center plane)', role: 'Secondary — constrains X, stops Y rotation', color: '#f59e0b' },
              { datum: 'C', type: 'Short outside width (center plane)', role: 'Tertiary — constrains Y translation', color: '#10b981' },
            ].map((item, i) => (
              <div key={i} className="rounded-lg p-3" style={{ background: item.color + '15', border: `1px solid ${item.color}40` }}>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-5 h-5 rounded text-white text-[10px] font-bold flex items-center justify-center"
                    style={{ backgroundColor: item.color }}>{item.datum}</div>
                  <div className="font-semibold text-slate-700">{item.type}</div>
                </div>
                <div className="text-slate-500">{item.role}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Establishing Multiple DRFs on One Part">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Complex parts with multiple mating interfaces may require <strong>multiple DRFs</strong>:
            a <em>global DRF</em> for overall location and a <em>local DRF</em> for local feature groups.
          </p>
          <p>
            Example: An adapter plate mounts to a housing via the bottom surface and lower pilot
            (global DRF A-B). An electric motor mounts to the top surface via upper pilot (local DRF C-D).
            Features on the top relate to C-D; features on the bottom relate to A-B.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-4 py-2 border-b border-slate-200">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Two-DRF Adapter Plate</div>
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="font-bold text-blue-600">Global DRF — A | B</div>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• A: Bottom face (flatness ⬜ 0.002)</li>
                <li>• B: Lower pilot cylinder (perp to A, ⊥ Ø0.000 M A)</li>
                <li>• Lower bolt holes positioned to A|B</li>
                <li>• Establishes how adapter mounts to housing</li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-bold text-amber-600">Local DRF — C | D</div>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• C: Top face (flatness ⬜ 0.002, profile △ 0.020 A)</li>
                <li>• D: Upper pilot (perp ⊥ 0.000 M C, position ⊕ 0.010 A|B)</li>
                <li>• Upper bolt holes positioned to C|D</li>
                <li>• The local CD DRF is related to global AB via tolerances</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-900 mt-4">
          <strong>Key principle:</strong> The local DRF features (C, D) are located to the global
          DRF (A, B) via their own tolerances. The CD DRF may move/tilt within these tolerances
          relative to AB. Upper bolt hole positions are measured in the CD frame.
        </div>
      </Section>

      <Section title="Constrained DOF — Explicit vs. Implied">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            By default, datum features referenced in an FCF constrain all degrees of freedom
            possible within their ability — in order of precedence. This is the <em>implied</em> default.
          </p>
          <p>
            ASME Y14.5-2018 allows explicitly stating which DOF are constrained by appending them
            to the datum letter in brackets: [x,y,z] for translations, [u,v,w] for rotations.
            This is used in complex setups (Unit 9) where the default behavior is insufficient.
          </p>
        </div>
        <div className="bg-slate-900 text-green-400 font-mono text-sm p-4 rounded-xl leading-relaxed">
          Standard:  ⊕ Ø0.6 Ⓜ  A  B  C<br />
          Explicit:  ⊕ Ø0.6 Ⓜ  A[z,u,v]  B[y,w]  C[x]
        </div>
        <div className="text-xs text-slate-500 mt-2">
          The explicit form shows exactly which DOF each datum constrains. Both forms are valid —
          the explicit form is used when customizing how the DRF is established for special cases.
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

function PatternHolesDiagram() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="text-xs font-semibold text-slate-500 mb-3">4-Hole Pattern as Secondary Datum B</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
        <div className="space-y-2">
          <div className="font-bold text-slate-700">At MMB (fixed TGC pins)</div>
          <svg viewBox="0 0 120 120" className="w-full h-28 border border-slate-100 rounded-lg">
            <rect x="10" y="10" width="100" height="100" rx="4" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1" />
            {[[30,30],[90,30],[30,90],[90,90]].map(([x,y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="8" fill="#1d4ed8" />
                <circle cx={x} cy={y} r="12" fill="none" stroke="#93c5fd" strokeWidth="1" strokeDasharray="2 2" />
              </g>
            ))}
            <text x="60" y="116" textAnchor="middle" fontSize="7" fill="#1d4ed8">MMB pins fixed — datum shift possible</text>
          </svg>
        </div>
        <div className="space-y-2">
          <div className="font-bold text-slate-700">At RMB (expanding TGC pins)</div>
          <svg viewBox="0 0 120 120" className="w-full h-28 border border-slate-100 rounded-lg">
            <rect x="10" y="10" width="100" height="100" rx="4" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" />
            {[[30,30],[90,30],[30,90],[90,90]].map(([x,y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="8" fill="#15803d" />
                <circle cx={x} cy={y} r="12" fill="#86efac" fillOpacity="0.4" stroke="#15803d" strokeWidth="1" />
                <circle cx={x} cy={y} r="16" fill="none" stroke="#86efac" strokeWidth="0.5" strokeDasharray="2 2" />
              </g>
            ))}
            <text x="60" y="116" textAnchor="middle" fontSize="7" fill="#15803d">Expanding pins — no datum shift</text>
          </svg>
        </div>
      </div>
    </div>
  )
}

function ExerciseSet() {
  const exercises = [
    {
      question: 'A 4-hole pattern is used as secondary datum feature B at MMB. What establishes the DRF?',
      options: [
        'The center of the single largest hole',
        'The best-fit center of the 4 TGC pins at MMB size',
        'The center of the first hole only',
        'The average of all hole centers',
      ],
      answer: 'The best-fit center of the 4 TGC pins at MMB size',
      explanation: 'The TGC consists of 4 fixed-location pins at MMB size. The DRF origin is the best-fit center of this pin pattern, not any individual hole. The basic dimensions originate from the axis of the theoretical TGCs.',
    },
    {
      question: 'When using outside widths as datum center planes B and C, where do the basic dimensions originate?',
      options: [
        'From the left edge of the part',
        'From the intersection of the datum center planes',
        'From datum feature A (the back face)',
        'From the largest hole in the pattern',
      ],
      answer: 'From the intersection of the datum center planes',
      explanation: 'Datum center planes B and C intersect at the centerlines of the part. Basic dimensions for features originate from this intersection, keeping all tolerance zones symmetrical about the part centerlines — consistent with how the part fits its mating pocket.',
    },
    {
      question: 'Why use a local DRF instead of a single global DRF for a complex part?',
      options: [
        'To use more datum letters',
        'To control local feature groups independently, keeping their relationship important while relaxing tight tolerance stack-ups to distant features',
        'Because the standard requires it for any part with more than 5 features',
        'To avoid using datum targets',
      ],
      answer: 'To control local feature groups independently, keeping their relationship important while relaxing tight tolerance stack-ups to distant features',
      explanation: 'Parts with multiple mating interfaces benefit from local DRFs. Features that mate together are tightly controlled to each other (local DRF), while the relationship between groups can be looser (larger tolerances). This maximizes manufacturing tolerance without affecting function.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</div>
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
                {!isRevealed && <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))} className="text-xs text-rose-500 hover:underline">Reveal answer</button>}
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
