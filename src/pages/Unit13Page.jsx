import { useState } from 'react'
import RunoutSimulator from '../components/simulations/RunoutSimulator'

export default function Unit13Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-emerald-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-emerald-600 mb-1">Unit 13</div>
          <h1 className="text-2xl font-bold text-slate-800">Coaxial Controls</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Circular and total runout, runout on flat surfaces, coaxial position vs profile
            of a surface, and why concentricity and symmetry were deprecated in ASME Y14.5-2018.
          </p>
        </div>
      </div>

      <Section title="Runout Overview">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            <strong>Runout</strong> is a composite tolerance that controls the relationship of
            one or more features to a datum axis established from a cylindrical datum feature.
            It measures the Full Indicator Movement (FIM) as the part is rotated 360° about
            its datum axis.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              sym: '↗', name: 'Circular Runout', color: '#10b981',
              zone: 'Two concentric circles (annular zone) in a single cross-sectional plane',
              dim: '2D — measured at each cross section independently',
              datums: 'Always requires a datum axis',
              what: 'FIM per cross-section: combines eccentricity, out-of-roundness, and wobble at each plane',
            },
            {
              sym: '⟺', name: 'Total Runout', color: '#06b6d4',
              zone: 'Two coaxial cylinders (3D zone) over entire controlled surface',
              dim: '3D — all cross-sections simultaneously',
              datums: 'Always requires a datum axis',
              what: 'FIM over entire surface: controls eccentricity, taper, out-of-roundness, wobble, and surface irregularity',
            },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: item.color }}>{item.sym}</div>
                <div className="font-bold text-slate-700">{item.name}</div>
              </div>
              <div className="text-xs text-slate-600 space-y-1.5">
                <div><span className="font-bold">Zone: </span>{item.zone}</div>
                <div><span className="font-bold">Dimension: </span>{item.dim}</div>
                <div><span className="font-bold">Datums: </span>{item.datums}</div>
                <div><span className="font-bold">Controls: </span>{item.what}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Circular vs Total Runout — Key Differences">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            The key to choosing between circular and total runout is understanding what you
            need to control functionally:
          </p>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
              <tr>
                <th className="px-3 py-2.5 text-left">Property</th>
                <th className="px-3 py-2.5 text-center text-emerald-600">Circular Runout</th>
                <th className="px-3 py-2.5 text-center text-cyan-600">Total Runout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { prop: 'Zone shape', circ: 'Annular (2 circles) per plane', total: 'Cylindrical (2 cylinders) over all' },
                { prop: 'Controls taper?', circ: 'No', total: 'Yes' },
                { prop: 'Controls waviness along axis?', circ: 'No (each plane independent)', total: 'Yes' },
                { prop: 'Controls eccentricity?', circ: 'Yes', total: 'Yes' },
                { prop: 'Controls out-of-roundness?', circ: 'Yes (per section)', total: 'Yes (over full length)' },
                { prop: 'Stricter?', circ: 'No — each section judged alone', total: 'Yes — all sections judged together' },
                { prop: 'Typical use', circ: 'Journals, bearing lands', total: 'Precision shafts, sealing surfaces' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-medium text-slate-700">{row.prop}</td>
                  <td className="px-3 py-2.5 text-center text-slate-500">{row.circ}</td>
                  <td className="px-3 py-2.5 text-center text-slate-500">{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Interactive Runout Simulator">
        <p className="text-sm text-slate-500 mb-4">
          Switch between circular and total runout. Adjust eccentricity, taper, and wobble
          sliders to see how they contribute to FIM. Green = within tolerance, red = out.
        </p>
        <RunoutSimulator />
      </Section>

      <Section title="Runout on Flat (Face) Surfaces">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Runout can also be applied to <strong>flat surfaces perpendicular to the datum
            axis</strong> — this controls <em>wobble</em> (the axial variation as the part
            rotates). The indicator moves along the radial direction while the part spins.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-sm text-slate-700 mb-2">Circular runout on face</div>
            <ul className="text-xs text-slate-600 space-y-1.5">
              <li>• Indicator is positioned at a <em>specific radius</em></li>
              <li>• FIM measured in one circular path at that radius</li>
              <li>• Controls wobble at one radial position only</li>
              <li>• Can be applied at multiple radii independently</li>
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-sm text-slate-700 mb-2">Total runout on face</div>
            <ul className="text-xs text-slate-600 space-y-1.5">
              <li>• Indicator traverses from inner to outer radius while part rotates</li>
              <li>• FIM measured across entire face simultaneously</li>
              <li>• Controls wobble + flatness of the face relative to datum axis</li>
              <li>• Stricter than circular runout on the same face</li>
            </ul>
          </div>
        </div>
        <FaceRunoutSVG />
      </Section>

      <Section title="Coaxial Controls Comparison">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            ASME Y14.5-2018 provides several ways to control coaxiality. The choice depends
            on what the functional requirement really is:
          </p>
        </div>
        <div className="space-y-3">
          {[
            {
              sym: '⊕', name: 'Position (Coaxial)', color: '#3b82f6',
              zone: 'Cylindrical tolerance zone around the datum axis',
              controls: 'Location of the feature\'s axis to the datum axis. At MMC, bonus tolerance applies.',
              when: 'Clearance fit; fastener through shaft; MMC/LMC modifiers needed',
            },
            {
              sym: '⌭', name: 'Profile of a Surface', color: '#8b5cf6',
              zone: 'Annular (shell) zone around the perfect coaxial surface',
              controls: 'Location + form + orientation of the entire surface to datum axis. No bonus.',
              when: 'Precision sealing surfaces; compound curves; no size tolerance interaction',
            },
            {
              sym: '↗', name: 'Circular Runout', color: '#10b981',
              zone: 'Annular zone per cross-section',
              controls: 'FIM per slice — composite of eccentricity and roundness. Quick to inspect.',
              when: 'Bearing journals, rotating shafts — dynamic balance less critical',
            },
            {
              sym: '⟺', name: 'Total Runout', color: '#06b6d4',
              zone: 'Cylindrical zone over full surface',
              controls: 'FIM over entire surface — composite of all errors along full length.',
              when: 'Precision grinding; maximum coaxiality of long features',
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-3 bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: item.color }}>{item.sym}</div>
              <div className="flex-1">
                <div className="font-bold text-sm text-slate-700 mb-1">{item.name}</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
                  <div><span className="font-bold">Zone: </span>{item.zone}</div>
                  <div><span className="font-bold">Controls: </span>{item.controls}</div>
                  <div><span className="font-bold text-emerald-600">Use when: </span>{item.when}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Concentricity & Symmetry — Deprecated">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Concentricity and symmetry were <strong>removed from ASME Y14.5-2018</strong>.
            They were rarely used correctly because they require establishing a derived median
            point (for concentricity) or median plane (for symmetry) — concepts difficult to
            measure in practice.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="font-bold text-sm text-red-700 mb-2">Concentricity (deprecated)</div>
            <div className="text-xs text-red-800 space-y-1.5">
              <p>Controlled the location of the derived median points of a circular feature — every cross-sectional center must lie within a cylindrical tolerance zone about the datum axis.</p>
              <p className="font-semibold mt-2">Replace with: Position or Circular/Total Runout</p>
            </div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="font-bold text-sm text-red-700 mb-2">Symmetry (deprecated)</div>
            <div className="text-xs text-red-800 space-y-1.5">
              <p>Controlled the location of the derived median plane of a slot or width — every median point must lie within two parallel planes about the datum center plane.</p>
              <p className="font-semibold mt-2">Replace with: Position (median plane) or Profile</p>
            </div>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 mt-4">
          <strong>Why removed?</strong> Median points/planes cannot be directly measured — only computed
          from many surface measurements. This led to inconsistent interpretation. Position and runout
          controls achieve the same functional goals and are directly measurable. If you see the
          concentricity or symmetry symbol on an older drawing, treat it as equivalent to position.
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

function FaceRunoutSVG() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 mt-4">
      <div className="text-xs font-semibold text-slate-500 mb-3">Runout on Face — FIM Direction</div>
      <svg viewBox="0 0 280 140" className="w-full h-32">
        {/* Shaft body */}
        <rect x="20" y="55" width="120" height="30" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" />
        {/* Face */}
        <rect x="140" y="30" width="20" height="80" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
        <text x="165" y="75" fontSize="9" fill="#1d4ed8">Face</text>

        {/* Datum axis */}
        <line x1="10" y1="70" x2="210" y2="70" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 2" />
        <text x="215" y="74" fontSize="9" fill="#ef4444">Datum A</text>

        {/* Indicator for circular runout (single point) */}
        <line x1="165" y1="30" x2="165" y2="10" stroke="#10b981" strokeWidth="1.5" />
        <rect x="155" y="5" width="20" height="10" fill="#d1fae5" stroke="#10b981" strokeWidth="1" rx="2" />
        <text x="165" y="13" textAnchor="middle" fontSize="7" fill="#059669">FIM</text>
        <text x="165" y="4" textAnchor="middle" fontSize="7" fill="#059669">Circular</text>
        <circle cx="165" cy="30" r="2" fill="#10b981" />

        {/* Indicator for total runout (sweeping) */}
        <path d="M 142 110 L 160 110 L 160 125" fill="none" stroke="#8b5cf6" strokeWidth="1.5" markerEnd="url(#sarrow)" />
        <text x="160" y="135" textAnchor="middle" fontSize="7" fill="#7c3aed">Total: sweeps full face</text>

        {/* Rotation arrow */}
        <path d="M 80 50 A 20 20 0 0 1 80 50" fill="none" />
        <path d="M 65 50 Q 80 40 95 50" fill="none" stroke="#475569" strokeWidth="1.5" markerEnd="url(#ra)" />
        <text x="80" y="42" textAnchor="middle" fontSize="8" fill="#475569">Rotate</text>
        <text x="80" y="52" textAnchor="middle" fontSize="8" fill="#475569">360°</text>
      </svg>
    </div>
  )
}

function ExerciseSet() {
  const exercises = [
    {
      question: 'What does FIM stand for and what does it measure in circular runout?',
      options: [
        'Feature Indicator Measurement — the average deviation of the surface',
        'Full Indicator Movement — the total range of indicator reading in one 360° rotation at one cross-section',
        'Fixture Interface Margin — the clearance between fixture and part',
        'Full Interface Measurement — total deviation over all cross-sections',
      ],
      answer: 'Full Indicator Movement — the total range of indicator reading in one 360° rotation at one cross-section',
      explanation: 'FIM (Full Indicator Movement) is the difference between the maximum and minimum indicator readings during one full 360° rotation. For circular runout, this is measured independently at each cross-sectional plane. The FIM must not exceed the runout tolerance value.',
    },
    {
      question: 'A shaft has circular runout controlled at 0.05 FIM. The indicator reads max = 0.032 and min = −0.019 at one cross-section. Does it pass?',
      options: [
        'Yes — max reading 0.032 < 0.05',
        'No — FIM = 0.051 > 0.05',
        'Yes — FIM = 0.032 < 0.05',
        'Cannot determine without more cross-sections',
      ],
      answer: 'No — FIM = 0.051 > 0.05',
      explanation: 'FIM = max − min = 0.032 − (−0.019) = 0.051mm. This exceeds the tolerance of 0.05mm. The FIM is the full swing of the indicator, not just the maximum reading from zero.',
    },
    {
      question: 'What geometric errors does total runout control that circular runout does NOT?',
      options: [
        'Eccentricity (offset of axis)',
        'Out-of-roundness at each cross-section',
        'Taper (diameter variation along the length) and waviness along the axis',
        'Parallelism to the datum axis',
      ],
      answer: 'Taper (diameter variation along the length) and waviness along the axis',
      explanation: 'Circular runout evaluates each cross-section independently — it misses taper (changing diameter) and axial waviness since these would show up identically at each individual cross-section. Total runout evaluates all cross-sections simultaneously with a single cylindrical zone, catching these additional error types.',
    },
    {
      question: 'Why were concentricity and symmetry removed from ASME Y14.5-2018?',
      options: [
        'They were redundant with runout tolerances in all cases',
        'They required derived median points/planes that cannot be directly measured, causing inconsistent application',
        'They were too strict for modern manufacturing',
        'They were replaced by a single new symbol covering both',
      ],
      answer: 'They required derived median points/planes that cannot be directly measured, causing inconsistent application',
      explanation: 'Concentricity required all derived median points (center of each cross-section) to lie within a cylindrical zone. Symmetry required all derived median plane points to lie between two parallel planes. Neither derived entity can be measured directly — you must compute them from many surface measurements, leading to inconsistent application. Position and runout achieve the same functional goals and are directly measurable.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</div>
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
                {!isRevealed && <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))} className="text-xs text-emerald-500 hover:underline">Reveal answer</button>}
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
