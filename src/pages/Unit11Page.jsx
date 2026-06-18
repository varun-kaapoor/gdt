import { useState } from 'react'
import FormToleranceViz from '../components/simulations/FormToleranceViz'
import ProfileInspector from '../components/simulations/ProfileInspector'

export default function Unit11Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-orange-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-orange-600 mb-1">Unit 11</div>
          <h1 className="text-2xl font-bold text-slate-800">Form Tolerances & Profile</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            All six form tolerances — their shapes, applications, and verification. Composite
            profile for refined control of contoured surfaces. Coplanarity of multiple surfaces
            using composite profile.
          </p>
        </div>
      </div>

      <Section title="Form Tolerance Overview">
        <div className="text-sm text-slate-600 mb-4">
          Form tolerances control the <strong>shape of a feature to itself</strong> — no datum
          references are allowed. There are four symbols covering six concepts:
        </div>
        <FormToleranceTable />
      </Section>

      <Section title="Two Types of Straightness and Flatness">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Both straightness and flatness have two versions depending on where the FCF is placed:
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TWO_TYPES.map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="font-bold text-sm text-slate-700 mb-1">{item.title}</div>
              <div className="text-xs text-slate-500 mb-2 italic">{item.placement}</div>
              <div className="text-xs text-slate-600 space-y-1.5">
                <div><span className="font-bold">Zone: </span>{item.zone}</div>
                <div><span className="font-bold">Rule #1: </span>
                  <span className={item.refinesRule ? 'text-green-700' : 'text-red-600'}>
                    {item.refinesRule ? 'Refines (tightens) Rule #1' : 'Relaxes Rule #1 — perfect form at MMC NOT required'}
                  </span>
                </div>
                <div><span className="font-bold">MMC/LMC: </span>{item.modifiers}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Flatness Design Considerations">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Flatness is used to qualify primary datum features (limiting rocking/instability),
            on seal and gasket surfaces, heat transfer contacts, and wherever two surfaces must
            mate with minimal gap. Key design rules:
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { rule: 'Refine size only', desc: 'Flatness must be smaller than the size tolerance', icon: '⊂' },
            { rule: 'Refine profile', desc: 'Flatness can refine profile: location controls position, flatness refines shape', icon: '⊂' },
            { rule: 'Per unit area', desc: 'Flatness per unit area (e.g. 0.1/20×20) prevents abrupt local variations', icon: '⊞' },
          ].map((item, i) => (
            <div key={i} className="bg-orange-50 border border-orange-200 rounded-xl p-3 text-xs text-orange-900">
              <div className="text-lg font-bold mb-1">{item.icon}</div>
              <div className="font-bold mb-1">{item.rule}</div>
              <div className="text-orange-700">{item.desc}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Interactive Form Tolerance Visualizer">
        <p className="text-sm text-slate-500 mb-4">
          Select a form tolerance type, adjust the zone width and surface deviation.
          The SVG shows the tolerance zone and whether the feature passes.
        </p>
        <FormToleranceViz />
      </Section>

      <Section title="Profile of a Surface Inspector">
        <div className="text-sm text-slate-600 leading-relaxed mb-4">
          Simulate a CMM inspection of a curved surface. Adjust the deviation at each of 8 measurement
          points and see whether the profile tolerance zone accepts or rejects the part. Toggle
          unequal bilateral to model asymmetric zones like the Apple Watch crystal opening.
        </div>
        <ProfileInspector />
      </Section>

      <Section title="Composite Profile">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            A <strong>composite profile FCF</strong> has two segments stacked in one frame.
            The <em>upper segment</em> (Pattern Locating Tolerance Zone Framework — PLTZF) locates
            the profile to the full DRF. The <em>lower segment</em> (Feature Relating Tolerance Zone
            Framework — FRTZF) refines shape and orientation but allows translation.
          </p>
        </div>
        <div className="space-y-4">
          {COMPOSITE_CASES.map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="font-mono text-xs bg-yellow-100 border border-yellow-400 px-2 py-1 rounded font-bold text-slate-800">
                  {item.fcf}
                </div>
                <div className="font-semibold text-sm text-slate-700">{item.name}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="font-bold text-blue-600 mb-1">Upper segment ({item.upper.tol} zone)</div>
                  <div className="text-slate-600">{item.upper.desc}</div>
                </div>
                <div>
                  <div className="font-bold text-green-600 mb-1">Lower segment ({item.lower.tol} zone)</div>
                  <div className="text-slate-600">{item.lower.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Profile — Coplanarity">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Composite profile applied to multiple separated surfaces controls <strong>coplanarity</strong>
            — ensuring all surfaces lie in the same plane and are parallel to datum A.
          </p>
          <p>
            The upper segment locates the surfaces to datum A within the larger tolerance.
            The lower segment constrains <em>rotation only to datum A</em> — the zones may float
            up/down together but must remain parallel to A. This controls coplanarity and parallelism.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-xs font-semibold text-slate-500 mb-3">Coplanarity Comparison</div>
          <div className="space-y-2 text-xs">
            {[
              { fcf: '4× ⬜ 0.040 A / ⬜ 0.010 A', result: 'Profile+flatness: coplanarity = 0.040 (zones move independently)' },
              { fcf: '4× ⬜ 0.040 A / ⬜ 0.010', result: 'Composite no lower datum: coplanarity relative to group = 0.010 (may tilt)' },
              { fcf: '4× ⬜ 0.040 A (single)', result: 'Single profile only: controls location but not coplanarity between surfaces' },
            ].map((row, i) => (
              <div key={i} className="flex gap-3 p-2 bg-slate-50 rounded-lg">
                <div className="font-mono text-orange-700 flex-shrink-0 w-44">{row.fcf}</div>
                <div className="text-slate-600">{row.result}</div>
              </div>
            ))}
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

function FormToleranceTable() {
  const rows = [
    { sym: '—', name: 'Straightness (line elements)', zone: '2 parallel lines', dim: '2D', datum: 'No', modifiers: 'No', color: '#3b82f6' },
    { sym: '⬜', name: 'Flatness (surface)', zone: '2 parallel planes', dim: '3D', datum: 'No', modifiers: 'No', color: '#10b981' },
    { sym: '○', name: 'Circularity (roundness)', zone: '2 concentric circles', dim: '2D', datum: 'No', modifiers: 'No', color: '#f59e0b' },
    { sym: '⌭', name: 'Cylindricity', zone: '2 concentric cylinders', dim: '3D', datum: 'No', modifiers: 'No', color: '#8b5cf6' },
    { sym: '—', name: 'Straightness (median line)', zone: 'Cylindrical', dim: '3D', datum: 'No', modifiers: 'Yes (MMC/LMC)', color: '#ef4444' },
    { sym: '⬜', name: 'Flatness (median plane)', zone: '2 parallel planes', dim: '3D', datum: 'No', modifiers: 'Yes (MMC/LMC)', color: '#dc2626' },
  ]
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-xs">
        <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
          <tr>
            <th className="px-3 py-2.5 text-left">Sym</th>
            <th className="px-3 py-2.5 text-left">Tolerance</th>
            <th className="px-3 py-2.5 text-left">Zone Shape</th>
            <th className="px-3 py-2.5 text-center">2D/3D</th>
            <th className="px-3 py-2.5 text-center">Datum?</th>
            <th className="px-3 py-2.5 text-center">Feature Modifiers?</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50">
              <td className="px-3 py-2.5 font-bold text-lg" style={{ color: row.color }}>{row.sym}</td>
              <td className="px-3 py-2.5 font-medium text-slate-700">{row.name}</td>
              <td className="px-3 py-2.5 text-slate-500">{row.zone}</td>
              <td className="px-3 py-2.5 text-center text-slate-500">{row.dim}</td>
              <td className="px-3 py-2.5 text-center text-red-600">{row.datum}</td>
              <td className="px-3 py-2.5 text-center text-slate-500">{row.modifiers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const TWO_TYPES = [
  {
    title: 'Straightness — Line Elements',
    placement: 'FCF directed to surface (arrow to surface)',
    zone: 'Series of 2D zones — two parallel lines',
    refinesRule: true,
    modifiers: 'Not allowed (surface control)',
  },
  {
    title: 'Straightness — Median Line',
    placement: 'FCF placed under/associated with size tolerance',
    zone: 'Cylindrical zone controls derived median line of cylindrical features',
    refinesRule: false,
    modifiers: 'MMC and LMC applicable — most commonly used at MMC',
  },
  {
    title: 'Flatness — Surface',
    placement: 'FCF directed to surface (most common)',
    zone: '3D — two parallel planes, entire surface unless partial length noted',
    refinesRule: true,
    modifiers: 'Not allowed (surface control)',
  },
  {
    title: 'Flatness — Median Plane',
    placement: 'FCF placed under/associated with size tolerance',
    zone: 'Two parallel planes control derived median plane of slots/widths/tabs',
    refinesRule: false,
    modifiers: 'MMC and LMC applicable',
  },
]

const COMPOSITE_CASES = [
  {
    fcf: '⬜ 0.5 A B\n⬜ 0.1 A',
    name: 'Composite Profile — One Lower Datum',
    upper: { tol: '0.5', desc: 'Fixed in translation and rotation to AB DRF. Controls location, orientation, and form.' },
    lower: { tol: '0.1', desc: 'Constrained ONLY IN ROTATION to datum A. Zone may translate up/down, left/right, and rotate horizontally within upper zone.' },
  },
  {
    fcf: '⬜ 0.5 A B\n⬜ 0.1 A B',
    name: 'Composite Profile — Two Lower Datums',
    upper: { tol: '0.5', desc: 'Fixed in translation and rotation to AB DRF. Controls location, orientation, and form.' },
    lower: { tol: '0.1', desc: 'Constrained in rotation to AB DRF. Zone may float up/down and left/right but MAY NOT ROTATE. Tighter orientation control.' },
  },
]

function ExerciseSet() {
  const exercises = [
    {
      question: 'Which form tolerances allow MMC or LMC modifiers on the feature tolerance?',
      options: [
        'Flatness-surface and circularity',
        'Straightness-median line and flatness-median plane only',
        'All form tolerances',
        'Cylindricity and straightness-line elements',
      ],
      answer: 'Straightness-median line and flatness-median plane only',
      explanation: 'Material condition modifiers apply only to form tolerances controlling median lines/planes (features of size). Flatness-surface, straightness-line elements, circularity, and cylindricity control surfaces and cannot use MMC/LMC.',
    },
    {
      question: 'What does the LOWER segment of a composite profile FCF control?',
      options: [
        'Location to the full DRF (same as upper)',
        'Form, orientation, and location between features — but only constrained in rotation to specified datums',
        'Only the flatness of the surface',
        'The profile to datum A in translation only',
      ],
      answer: 'Form, orientation, and location between features — but only constrained in rotation to specified datums',
      explanation: 'The lower segment (FRTZF) refines form, orientation, and feature-to-feature location. With one datum, it is only rotationally constrained (free to translate). With two datums, it is constrained in both rotations but still free to translate.',
    },
    {
      question: 'Composite profile with a lower segment referencing datum A only — what is NOT controlled?',
      options: [
        'Flatness of the surface',
        'Profile shape (form)',
        'Location of the surface to the DRF (translation)',
        'Perpendicularity to datum A',
      ],
      answer: 'Location of the surface to the DRF (translation)',
      explanation: 'The lower segment with only datum A (orientation datum) is free to translate. It controls form and perpendicularity/angularity to A, but NOT the location (translation) to the DRF. The upper segment controls location.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</div>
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
                {!isRevealed && <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))} className="text-xs text-orange-500 hover:underline">Reveal answer</button>}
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
