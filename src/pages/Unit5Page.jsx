import { useState } from 'react'
import PositionChecker from '../components/simulations/PositionChecker'

export default function Unit5Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-red-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-red-600 mb-1">Unit 5</div>
          <h1 className="text-2xl font-bold text-slate-800">DRF Configurations & Position Inspection</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Establish datum reference frames from different feature type combinations. Verify position
            tolerance conformance using coordinate measurements and the actual position formula.
          </p>
        </div>
      </div>

      <Section title="Qualifying Datum Features">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Datum features must be <strong>qualified</strong> by applying size and geometric tolerances
            so the DRF is repeatable and reliable. There are four types of tolerances for qualifying datum features:
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { type: 'Size', sym: '±', desc: 'Controls how large/small a feature may be; also controls form', color: '#3b82f6' },
            { type: 'Form', sym: '⬜', desc: 'Controls shape of a feature to itself — flatness, circularity', color: '#8b5cf6' },
            { type: 'Orientation', sym: '⊥', desc: 'Controls angle of a feature to the DRF — perpendicularity, angularity', color: '#f59e0b' },
            { type: 'Location', sym: '⊕', desc: 'Controls distance to the DRF; position for features of size, profile for surfaces', color: '#10b981' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-3">
              <div className="text-2xl font-bold mb-1" style={{ color: item.color }}>{item.sym}</div>
              <div className="text-xs font-bold text-slate-700 mb-1">{item.type}</div>
              <div className="text-xs text-slate-500 leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-900 mt-4">
          <strong>Rule:</strong> A lower precedence datum feature cannot override any degrees of freedom
          already constrained by a higher precedence datum feature. Each subsequent datum constrains
          all remaining DOF possible within its ability.
        </div>
      </Section>

      <Section title="DRF Setup Configurations">
        <div className="text-sm text-slate-600 mb-4">
          The same part can be set up with different DRF configurations depending on which features
          are selected as primary, secondary, and tertiary datums.
        </div>
        <div className="space-y-4">
          {DRF_SETUPS.map((setup, i) => (
            <DRFSetupCard key={i} {...setup} />
          ))}
        </div>
      </Section>

      <Section title="Position Inspection with Coordinate Measurement">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            To verify a position tolerance from CMM or open-setup inspection data, use the
            <strong> Actual Position formula</strong>:
          </p>
          <div className="bg-slate-900 text-green-400 font-mono text-sm p-4 rounded-xl">
            Actual Position (Ø) = 2√(x² + y²)
          </div>
          <p>
            Where x and y are the deviations from true position measured from the DRF.
            The result must be compared to the <strong>allowed position</strong> = stated tolerance + bonus.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {[
              { label: 'MMC bonus', formula: 'Actual Size − MMC Size', note: 'For holes at MMC' },
              { label: 'LMC bonus', formula: 'LMC Size − Actual Size', note: 'For holes at LMC' },
              { label: 'RFS bonus', formula: '0 (no bonus)', note: 'Always stated tolerance' },
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                <div className="font-bold text-slate-700 mb-1">{item.label}</div>
                <div className="font-mono text-blue-600">{item.formula}</div>
                <div className="text-slate-400 mt-1">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Interactive Position Checker">
        <p className="text-sm text-slate-500 mb-4">
          Enter the feature size limits, tolerance, and measured X/Y deviations to check conformance.
          Drag sliders to see how actual size and deviations affect the result.
        </p>
        <PositionChecker />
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

const DRF_SETUPS = [
  {
    name: 'Surface · Surface · Surface (H, L, P)',
    primary: { datum: 'H', type: 'Planar surface', dof: '1T + 2R = 3 DOF', qualifier: 'Flatness', color: '#3b82f6' },
    secondary: { datum: 'L', type: 'Planar surface', dof: '1T + 1R = 2 DOF', qualifier: 'Perpendicularity to H', color: '#f59e0b' },
    tertiary: { datum: 'P', type: 'Planar surface', dof: '1T = 1 DOF', qualifier: 'Perpendicularity to H, L', color: '#10b981' },
    note: 'Classic 3-2-1 prismatic setup. Most stable for rectangular parts. Total: 6 DOF constrained.',
  },
  {
    name: 'Surface · Shaft · Surface (N, E, H)',
    primary: { datum: 'N', type: 'Planar surface', dof: '1T + 2R = 3 DOF', qualifier: 'Flatness', color: '#3b82f6' },
    secondary: { datum: 'E', type: 'Cylindrical feature (axis)', dof: '2T = 2 DOF', qualifier: 'Perpendicularity to N', color: '#f59e0b' },
    tertiary: { datum: 'H', type: 'Surface (anti-rotation)', dof: '1R = 1 DOF', qualifier: 'Profile to N, E', color: '#10b981' },
    note: 'Face + cylindrical boss + anti-rotation surface. Common for flanged parts. Cylinder provides 2T; surface stops rotation.',
  },
  {
    name: 'Shaft · Surface · Width (E, N, R)',
    primary: { datum: 'E', type: 'Cylindrical OD/ID (axis)', dof: '2T + 2R = 4 DOF', qualifier: 'Size tolerance', color: '#3b82f6' },
    secondary: { datum: 'N', type: 'End face (plane)', dof: '1T = 1 DOF', qualifier: 'Perpendicularity to E', color: '#f59e0b' },
    tertiary: { datum: 'R', type: 'Width (center plane)', dof: '1R = 1 DOF', qualifier: 'Position to E, N', color: '#10b981' },
    note: 'Shaft primary constrains 4 DOF. Used for turned/cylindrical parts. Keyway or slot stops rotation.',
  },
]

function DRFSetupCard({ name, primary, secondary, tertiary, note }) {
  const datums = [primary, secondary, tertiary]
  const labels = ['Primary', 'Secondary', 'Tertiary']
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="font-semibold text-sm text-slate-700 mb-3">{name}</div>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {datums.map((d, i) => (
          <div key={i} className="rounded-lg border p-2.5" style={{ borderColor: d.color + '40', background: d.color + '10' }}>
            <div className="text-xs font-bold mb-0.5" style={{ color: d.color }}>{labels[i]}</div>
            <div className="inline-flex items-center justify-center w-5 h-5 rounded text-white text-[10px] font-bold mb-1"
              style={{ backgroundColor: d.color }}>{d.datum}</div>
            <div className="text-xs text-slate-600">{d.type}</div>
            <div className="text-xs font-semibold mt-1" style={{ color: d.color }}>{d.dof}</div>
            <div className="text-xs text-slate-400 mt-0.5">{d.qualifier}</div>
          </div>
        ))}
      </div>
      <div className="text-xs text-slate-400 leading-relaxed">{note}</div>
    </div>
  )
}

function ExerciseSet() {
  const exercises = [
    {
      question: 'A hole measures Ø16.1mm actual size. MMC = Ø15.9mm, stated position tolerance = Ø0.7mm at MMC. What is the allowed position?',
      options: ['Ø0.7mm', 'Ø0.9mm', 'Ø1.0mm', 'Ø1.4mm'],
      answer: 'Ø0.9mm',
      explanation: 'Bonus = Actual − MMC = 16.1 − 15.9 = 0.2mm. Allowed = Stated + Bonus = 0.7 + 0.2 = Ø0.9mm.',
    },
    {
      question: 'A hole has X deviation = +0.3mm and Y deviation = −0.4mm from true position. What is the actual position?',
      options: ['Ø0.7mm', 'Ø0.5mm', 'Ø1.0mm', 'Ø0.35mm'],
      answer: 'Ø1.0mm',
      explanation: 'Actual Position = 2√(x² + y²) = 2√(0.3² + 0.4²) = 2√(0.09 + 0.16) = 2√0.25 = 2 × 0.5 = Ø1.0mm.',
    },
    {
      question: 'Which qualifier is typically applied to a primary planar datum feature?',
      options: ['Perpendicularity', 'Parallelism', 'Flatness', 'Circularity'],
      answer: 'Flatness',
      explanation: 'A primary planar datum feature is qualified with a flatness tolerance because it is self-referencing (no higher datum yet established). Perpendicularity and parallelism require a reference datum.',
    },
    {
      question: 'In a Surface·Shaft·Surface DRF, how many DOF does the cylindrical secondary datum constrain?',
      options: ['1 DOF', '2 DOF', '3 DOF', '4 DOF'],
      answer: '2 DOF',
      explanation: 'When used as a SECONDARY datum (after a primary plane), a cylindrical feature constrains 2 translational DOF (the two axes perpendicular to the cylinder axis). The plane already removed tilting rotations.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</div>
              <div className="flex-1 space-y-3">
                <div className="text-sm font-medium text-slate-700">{ex.question}</div>
                <div className="flex flex-wrap gap-2">
                  {ex.options.map((opt, j) => (
                    <button key={j} disabled={isRevealed}
                      onClick={() => setAnswers(p => ({ ...p, [i]: opt }))}
                      className={`px-3 py-1.5 text-xs rounded-lg border font-medium transition-all
                        ${isRevealed && opt === ex.answer ? 'bg-green-100 border-green-400 text-green-800'
                          : isRevealed && opt === userAnswer ? 'bg-red-100 border-red-300 text-red-800'
                          : userAnswer === opt ? 'bg-blue-50 border-blue-400 text-blue-800'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'}`}>
                      {opt}
                    </button>
                  ))}
                </div>
                {!isRevealed && <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))} className="text-xs text-red-500 hover:underline">Reveal answer</button>}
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
