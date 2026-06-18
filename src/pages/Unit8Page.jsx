import { useState } from 'react'

export default function Unit8Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-indigo-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-indigo-600 mb-1">Unit 8</div>
          <h1 className="text-2xl font-bold text-slate-800">Simultaneous & Separate Requirements</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Understand when tolerances share a single datum reference frame (simultaneous requirement)
            versus when they are evaluated independently (separate requirement). Learn datum feature
            modifiers for rotational control: RMB, MMB, and Basic.
          </p>
        </div>
      </div>

      <Section title="Simultaneous Requirement — Default Behavior">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            A <strong>simultaneous requirement</strong> applies to position and profile tolerances
            that reference <em>common datum features in the same order of precedence at the same
            boundary conditions</em>. These tolerances form a single pattern — there is no translation
            or rotation between their datum reference frames.
          </p>
          <p>
            This is the <strong>default</strong>. When two FCFs reference the same datums in the
            same order (e.g., both reference A|B at MMB), they are one pattern and must be checked
            simultaneously. A functional gage can check all features at once.
          </p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-900">
          <strong>Example:</strong> Two sets of bolt hole patterns both referenced to A|B(Ⓜ) — they
          are simultaneous. The holes cannot shift relative to each other or to the profile zones.
          One gage checks everything.
        </div>
        <div className="mt-4">
          <SimultaneousDiagram />
        </div>
      </Section>

      <Section title="Separate Requirement — Must Be Specified">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            To override the default simultaneous requirement, place the note <strong>SEP REQT</strong>
            (Separate Requirement) under each feature control frame. This allows the patterns to rotate
            or shift relative to each other independently.
          </p>
          <p>
            With SEP REQT, each feature control frame is evaluated with its own candidate DRF — the
            part may be repositioned for each evaluation. Separate gages are required.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-sm text-slate-700 mb-2">Simultaneous (default)</div>
            <ul className="text-xs text-slate-600 space-y-1.5">
              <li className="flex gap-2"><span className="text-green-600 font-bold">+</span>Single pattern — no relative movement</li>
              <li className="flex gap-2"><span className="text-green-600 font-bold">+</span>One functional gage checks all features</li>
              <li className="flex gap-2"><span className="text-green-600 font-bold">+</span>Best for assembly where patterns must align</li>
              <li className="flex gap-2"><span className="text-red-500 font-bold">−</span>Less flexible in inspection</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-sm text-slate-700 mb-2">Separate (SEP REQT)</div>
            <ul className="text-xs text-slate-600 space-y-1.5">
              <li className="flex gap-2"><span className="text-green-600 font-bold">+</span>Each pattern evaluated independently</li>
              <li className="flex gap-2"><span className="text-green-600 font-bold">+</span>More tolerance for loose assemblies</li>
              <li className="flex gap-2"><span className="text-red-500 font-bold">−</span>Patterns may rotate/shift to each other</li>
              <li className="flex gap-2"><span className="text-red-500 font-bold">−</span>Multiple gages or setups required</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Rotational Control — Datum Feature Modifiers for Surfaces">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            For a surface used as a datum feature to <em>stop rotation</em>, material boundary
            modifiers affect how the True Geometric Counterpart (TGC) engages the surface.
            The three options are RMB (default), MMB, and Basic [BSC].
          </p>
        </div>
        <div className="space-y-4">
          {ROTATIONAL_MODIFIERS.map((m, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="px-2 py-0.5 rounded text-xs font-bold text-white" style={{ backgroundColor: m.color }}>{m.symbol}</div>
                <div className="font-semibold text-sm text-slate-700">{m.name}</div>
              </div>
              <div className="text-sm text-slate-600 mb-2">{m.description}</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-50 rounded p-2">
                  <div className="font-semibold text-slate-500">TGC behavior</div>
                  <div className="text-slate-600">{m.tgc}</div>
                </div>
                <div className="bg-slate-50 rounded p-2">
                  <div className="font-semibold text-slate-500">Use when</div>
                  <div className="text-slate-600">{m.useWhen}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Opposed vs. Unopposed Planar Surface">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            <strong>Opposed surface:</strong> The datum surface faces the datum axis. The TGC
            is a plane fixed at a specific location (MMB boundary). The part can rotate within
            the confines of the MMB boundary.
          </p>
          <p>
            <strong>Unopposed surface:</strong> The datum surface does NOT face the datum axis —
            it is on one side. The TGC must progress to contact the datum feature. With RMB,
            the TGC progresses to maximum contact (leveling the feature). With MMB, the TGC
            is fixed at MMB size. With Basic [BSC], the TGC is fixed at basic location.
          </p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
          <strong>Y14.5-2018 Change:</strong> In the 2009 standard, an unopposed surface at MMB
          always made contact with its TGC. In 2018, the datum feature may <em>not</em> remain
          in contact — it can rotate within the profile tolerance bounds and confines of the MMB departure.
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

const ROTATIONAL_MODIFIERS = [
  {
    name: 'RMB — Regardless of Material Boundary',
    symbol: 'RMB (implied)',
    color: '#64748b',
    description: 'The TGC progresses/expands from MMB to make maximum contact with the datum feature. The DRF rotates to the most stable orientation.',
    tgc: 'Moves to maximum contact. Part levels/aligns to datum feature.',
    useWhen: 'Mating part is adjustable or self-aligning. Most common default.',
  },
  {
    name: 'MMB — Maximum Material Boundary',
    symbol: 'Ⓜ',
    color: '#f59e0b',
    description: 'The TGC is fixed at the MMB size (half the profile tolerance below basic). The part may rotate within the profile tolerance and MMB departure bounds.',
    tgc: 'Fixed at MMB location. Part may shift/rotate within confines.',
    useWhen: 'Mating feature is fixed in the assembly. Part can adjust its rotational position.',
  },
  {
    name: 'Basic [BSC]',
    symbol: '[BSC]',
    color: '#3b82f6',
    description: 'The TGC is fixed at the basic (theoretically exact) location. The datum feature must always remain in contact with the TGC.',
    tgc: 'Fixed at basic location. Part must always contact TGC.',
    useWhen: 'Mating feature is fixed at basic location in assembly. Most restrictive option.',
  },
]

function SimultaneousDiagram() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wide">Simultaneous vs. Separate — Concept</div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-xs font-bold text-green-700 mb-2 text-center">Simultaneous (default)</div>
          <svg viewBox="0 0 100 100" className="w-full h-24">
            <rect x="10" y="10" width="80" height="80" rx="4" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1" />
            <circle cx="30" cy="30" r="6" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
            <circle cx="70" cy="30" r="6" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
            <circle cx="30" cy="70" r="6" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
            <circle cx="70" cy="70" r="6" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="5" y="5" width="90" height="90" rx="6" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="50" y="98" textAnchor="middle" fontSize="7" fill="#22c55e">One gage — all features locked</text>
          </svg>
        </div>
        <div>
          <div className="text-xs font-bold text-orange-600 mb-2 text-center">Separate (SEP REQT)</div>
          <svg viewBox="0 0 100 100" className="w-full h-24">
            <rect x="10" y="10" width="80" height="80" rx="4" fill="#fff7ed" stroke="#f59e0b" strokeWidth="1" />
            <circle cx="30" cy="30" r="6" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
            <circle cx="70" cy="30" r="6" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
            <circle cx="35" cy="72" r="6" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
            <circle cx="68" cy="68" r="6" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="15" y="15" width="50" height="30" rx="3" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 2" />
            <rect x="20" y="55" width="55" height="35" rx="3" fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 2" />
            <text x="50" y="98" textAnchor="middle" fontSize="7" fill="#f59e0b">Patterns may shift separately</text>
          </svg>
        </div>
      </div>
    </div>
  )
}

function ExerciseSet() {
  const exercises = [
    {
      question: 'What is the default condition when two FCFs reference the same datums in the same order at the same boundary conditions?',
      options: ['Separate Requirement', 'Simultaneous Requirement', 'Independent Requirement', 'Composite Requirement'],
      answer: 'Simultaneous Requirement',
      explanation: 'Simultaneous requirement is the default. All position and profile tolerances referencing common datum features in the same order/boundary form a single pattern with no relative movement between their DRFs.',
    },
    {
      question: 'How do you override the default simultaneous requirement?',
      options: ['Add "BASIC" under the FCF', 'Add "SEP REQT" under each FCF', 'Use RFS instead of MMC', 'Reference datums in different order'],
      answer: 'Add "SEP REQT" under each FCF',
      explanation: 'SEP REQT (Separate Requirement) placed under each feature control frame allows the patterns to be evaluated independently, with rotation/shift allowed between them.',
    },
    {
      question: 'With a Basic [BSC] datum modifier on a rotational control surface, what is required?',
      options: ['The TGC expands to maximum contact', 'The TGC is fixed at the MMB size', 'The datum feature must always remain in contact with the TGC at basic location', 'No contact is required'],
      answer: 'The datum feature must always remain in contact with the TGC at basic location',
      explanation: '[BSC] fixes the TGC at the theoretically exact basic location. The datum feature must always contact this TGC. This is the most restrictive option, used when the mating feature is fixed at basic in the assembly.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-indigo-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</div>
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
                {!isRevealed && <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))} className="text-xs text-indigo-500 hover:underline">Reveal answer</button>}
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
