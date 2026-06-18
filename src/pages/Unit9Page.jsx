import { useState } from 'react'

export default function Unit9Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-teal-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-teal-600 mb-1">Unit 9</div>
          <h1 className="text-2xl font-bold text-slate-800">Datum Targets</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Datum targets specify exact contact points, lines, or areas on datum features to
            establish a repeatable DRF — especially useful for castings, forgings, sheet metal,
            plastic parts, and non-rigid (flexible) parts.
          </p>
        </div>
      </div>

      <Section title="What Are Datum Targets?">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            When a datum feature is imperfect (warped casting, stamped sheet metal, flexible plastic),
            using the entire surface as a datum can be unstable or non-repeatable. <strong>Datum targets</strong>
            identify specific points, lines, or areas on the datum feature where the TGC (gage pin,
            gage ball, or pad) contacts the part.
          </p>
          <p>
            Datum targets are identified with a <strong>datum target symbol</strong>: a circle divided
            horizontally, with the upper half showing the target area size and lower half showing the
            target ID (e.g., A1, A2, B3). Basic dimensions locate the targets on the part.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {TARGET_TYPES.map((t, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-3 text-center">
              <div className="flex justify-center mb-2">
                <svg width="50" height="50" viewBox="0 0 50 50">
                  {t.svg}
                </svg>
              </div>
              <div className="font-bold text-sm text-slate-700">{t.name}</div>
              <div className="text-xs text-slate-500 mt-1">{t.desc}</div>
              <div className="text-xs text-slate-400 mt-1 font-mono">{t.symbol}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Datum Target Scheme — 3-2-1">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Datum targets implement the 3-2-1 principle with specific point, line, or area contacts:
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-3 divide-x divide-slate-200 text-center p-4">
            {[
              { rank: 'Primary (A)', targets: 'A1, A2, A3', min: '3 points', constrain: '1T + 2R = 3 DOF', color: '#3b82f6' },
              { rank: 'Secondary (B)', targets: 'B1, B2', min: '2 points', constrain: '1T + 1R = 2 DOF', color: '#f59e0b' },
              { rank: 'Tertiary (C)', targets: 'C1', min: '1 point', constrain: '1T = 1 DOF', color: '#10b981' },
            ].map((item, i) => (
              <div key={i} className="px-3 py-2">
                <div className="font-bold text-xs mb-1" style={{ color: item.color }}>{item.rank}</div>
                <div className="text-sm font-bold text-slate-700">{item.targets}</div>
                <div className="text-xs text-slate-500">{item.min} min</div>
                <div className="text-xs font-semibold mt-1" style={{ color: item.color }}>{item.constrain}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 text-sm text-slate-600 leading-relaxed">
          Datum target points for the primary datum are evenly spaced to form a stable 3-point
          contact plane. The secondary and tertiary contacts stop the remaining degrees of freedom.
        </div>
      </Section>

      <Section title="Datum Targets on Cylindrical Features">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Datum targets on cylindrical features establish a datum axis or center plane. By default,
            targets on features of size apply at RMB (centering). Targets may be modified at MMB
            where they are fixed at the MMB radial distance.
          </p>
          <p>
            Example: Three equally spaced B targets (B1, B2, B3) on a cylindrical OD create a
            datum axis by triangulation. An A target on one end establishes the primary plane.
            Combined, A-B creates a single axis datum.
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-900">
          <strong>Datum clarification:</strong> When datums are established by datum targets, the
          datum may be identified by a note such as "DATUM AXIS A" or "DATUM PLANE A" near the
          datum feature symbol. This is new in ASME Y14.5-2018.
        </div>
      </Section>

      <Section title="Plastic Parts with Draft">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Injection-molded and die-cast parts have <strong>drafted surfaces</strong> (angled walls)
            to allow removal from the mold. Datum targets are essential for establishing a stable,
            repeatable DRF on drafted surfaces.
          </p>
          <p>
            Datum target areas on drafted surfaces specify exact contact areas. Size tolerances
            on drafted holes use special notation:
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { note: 'Ø5.6±0.1 AT DEPTH SHOWN', meaning: 'Only the circular cross section at the specified depth must be within 5.5–5.7mm' },
            { note: 'Ø5.6±0.3 DFT INCL', meaning: 'The entire drafted hole including draft must lie within 5.3–5.9mm' },
            { note: 'Ø10±0.2 +DFT', meaning: 'The smallest end of the drafted hole (before draft) must be within 9.8–10.2mm' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-3">
              <div className="font-mono text-xs font-bold text-purple-700 mb-2">{item.note}</div>
              <div className="text-xs text-slate-500">{item.meaning}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Non-Rigid Parts & Restrained Condition">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            <strong>Y14.5-2018 default:</strong> All dimensions and tolerances apply in the
            <em> free state</em> (no external forces). For non-rigid parts (sheet metal, plastics,
            rubber), the part's free-state shape may violate tolerances that are fine in assembled
            (bolted-down) condition.
          </p>
          <p>
            A <strong>restrained condition note</strong> on the drawing overrides this default —
            specifying the datum features must be clamped/bolted per the note before measurement.
            The note defines the magnitude, direction, sequence, and area of the restraint force.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 space-y-2">
            <div className="font-bold">Restrained Condition Note includes:</div>
            <ul className="text-xs space-y-1">
              <li>• Magnitude of force (clamp load, torque)</li>
              <li>• Location and direction of force</li>
              <li>• Sequence of application</li>
              <li>• Area/shape of contact</li>
              <li>• Gravity direction (for sagging parts)</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-sm text-slate-600 space-y-2">
            <div className="font-bold text-slate-700">Free State Symbol ⓕ</div>
            <p className="text-xs text-slate-500 leading-relaxed">
              When most tolerances apply restrained, specific tolerances that must be checked
              in the free state use the free state modifier (circle F) placed after the tolerance value.
              Example: circularity must be checked before clamping.
            </p>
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

const TARGET_TYPES = [
  {
    name: 'Point Target',
    desc: 'Contact at a single point — spherical gage ball',
    symbol: 'A1 (no size)',
    svg: (
      <>
        <circle cx="25" cy="25" r="14" fill="none" stroke="#64748b" strokeWidth="1.5" />
        <line x1="11" y1="25" x2="39" y2="25" stroke="#64748b" strokeWidth="1.5" />
        <text x="25" y="22" textAnchor="middle" fontSize="7" fill="#64748b" fontWeight="bold"></text>
        <text x="25" y="35" textAnchor="middle" fontSize="7" fill="#64748b">A1</text>
        <circle cx="25" cy="12" r="2" fill="#3b82f6" />
        <line x1="25" y1="14" x2="25" y2="11" stroke="#3b82f6" strokeWidth="1" />
      </>
    ),
  },
  {
    name: 'Line Target',
    desc: 'Contact along a line — cylindrical gage rod',
    symbol: 'B1 (with length)',
    svg: (
      <>
        <circle cx="25" cy="25" r="14" fill="none" stroke="#64748b" strokeWidth="1.5" />
        <line x1="11" y1="25" x2="39" y2="25" stroke="#64748b" strokeWidth="1.5" />
        <text x="25" y="35" textAnchor="middle" fontSize="7" fill="#64748b">B1</text>
        <line x1="15" y1="11" x2="35" y2="11" stroke="#f59e0b" strokeWidth="2" />
        <circle cx="15" cy="11" r="1.5" fill="#f59e0b" />
        <circle cx="35" cy="11" r="1.5" fill="#f59e0b" />
      </>
    ),
  },
  {
    name: 'Area Target',
    desc: 'Contact over an area — flat gage pad',
    symbol: 'C1 Ø10 (with size)',
    svg: (
      <>
        <circle cx="25" cy="25" r="14" fill="none" stroke="#64748b" strokeWidth="1.5" />
        <line x1="11" y1="25" x2="39" y2="25" stroke="#64748b" strokeWidth="1.5" />
        <text x="25" y="22" textAnchor="middle" fontSize="7" fill="#64748b">Ø10</text>
        <text x="25" y="35" textAnchor="middle" fontSize="7" fill="#64748b">C1</text>
        <rect x="15" y="5" width="20" height="8" rx="2" fill="#10b981" fillOpacity="0.3" stroke="#10b981" strokeWidth="1" />
      </>
    ),
  },
]

function ExerciseSet() {
  const exercises = [
    {
      question: 'Why are datum targets used on cast or molded parts instead of designating the entire surface as a datum feature?',
      options: [
        'Castings are always flat enough to use the whole surface',
        'To ensure repeatable, specific contact with the TGC despite imperfect or flexible surfaces',
        'Because the standard requires it for all metal parts',
        'To avoid needing a surface plate',
      ],
      answer: 'To ensure repeatable, specific contact with the TGC despite imperfect or flexible surfaces',
      explanation: 'Cast, forged, or molded surfaces are often warped or non-planar. Using the entire surface as a datum can rock or produce non-repeatable results. Datum targets specify exact contact locations for stable, reproducible fixturing.',
    },
    {
      question: 'A plastic part drawing states "UNLESS OTHERWISE SPECIFIED, ALL DIMENSIONS AND TOLERANCES APPLY IN THE RESTRAINED CONDITION." What does this mean?',
      options: [
        'All tolerances apply to the free (unloaded) part',
        'The part must be clamped per the restraint note before measurement',
        'Only form tolerances are checked restrained',
        'The part cannot be measured without a CMM',
      ],
      answer: 'The part must be clamped per the restraint note before measurement',
      explanation: 'The restrained condition note overrides the Y14.5-2018 default (free state). The part must be clamped/restrained as specified on the drawing before measuring any tolerances — simulating the assembled condition.',
    },
    {
      question: 'How many datum target points are minimum to establish a primary datum plane?',
      options: ['1 point', '2 points', '3 points', '4 points'],
      answer: '3 points',
      explanation: 'Three non-collinear points define a plane (3-point contact for the primary datum). This implements the 3-2-1 locating principle where primary: 3 points, secondary: 2 points, tertiary: 1 point.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-teal-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</div>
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
                {!isRevealed && <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))} className="text-xs text-teal-500 hover:underline">Reveal answer</button>}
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
