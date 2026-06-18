import { useState } from 'react'
import OrientationViz from '../components/simulations/OrientationViz'

export default function Unit6Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-cyan-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-cyan-600 mb-1">Unit 6</div>
          <h1 className="text-2xl font-bold text-slate-800">Orientation Tolerances</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Parallelism, perpendicularity, and angularity — the three orientation controls.
            Learn when to use each, how tolerance zones are oriented, and how they interact
            with location (profile) tolerances.
          </p>
        </div>
      </div>

      <Section title="Orientation Tolerance Overview">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Orientation tolerances control the <em>angle</em> of a surface, axis, or center plane
            relative to the Datum Reference Frame. They are <strong>constrained only in rotational
            degrees of freedom</strong> — the zone may translate freely but must remain at the
            specified angle.
          </p>
          <p>
            This is the key distinction from location tolerances (profile, position): orientation
            zones float in translation. If location must also be controlled, add a profile or position
            tolerance.
          </p>
        </div>
        <OrientationSummaryTable />
      </Section>

      <Section title="The Geometric Tolerance Hierarchy">
        <div className="text-sm text-slate-600 mb-4">
          Each level of the hierarchy refines the previous. A location tolerance controls orientation
          implicitly; an orientation tolerance refines it. A form tolerance refines both.
        </div>
        <HierarchyChart />
      </Section>

      <Section title="Parallelism">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            <strong>Parallelism</strong> is the condition of a surface, axis, or center plane
            equidistant at all points from the datum plane or axis. The tolerance zone is two
            parallel planes oriented parallel to the datum.
          </p>
          <p>
            Key: The parallelism zone may <em>float</em> up and down (translate) but must remain
            parallel to the datum. It does NOT control location (height) — that requires a profile
            or size tolerance. Since it controls a surface, it also controls flatness within the zone.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FactCard
            title="Parallelism on a Surface"
            symbol="// 0.002 A"
            zone="Two parallel planes, parallel to datum A"
            inspection="Mount on datum A. Move indicator over surface. FIM = parallelism value. Max − min of deviations."
            note="Zone floats up/down. Profile controls location; parallelism refines it."
            color="#3b82f6"
          />
          <FactCard
            title="Parallelism on an Axis"
            symbol="// Ø0.1 A"
            zone="Cylindrical zone parallel to datum axis A"
            inspection="Measure axis locations at multiple cross-sections. Axis must lie in cylindrical zone."
            note="Ø symbol creates cylindrical zone. Without Ø, zone is two parallel planes."
            color="#8b5cf6"
          />
        </div>
      </Section>

      <Section title="Perpendicularity">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            <strong>Perpendicularity</strong> is the condition of a surface, median plane, or axis
            oriented at exactly 90° to the DRF. The tolerance zone is two parallel planes
            perpendicular to the datum. Applied to a planar surface, it also controls flatness.
          </p>
          <p>
            <strong>EACH ELEMENT</strong> modifier changes perpendicularity from a 3D to a 2D
            control — a series of 2D tolerance zones for individual line elements of the surface.
            The 2018 standard no longer recommends EACH RADIAL ELEMENT; use profile instead.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FactCard
            title="Perpendicularity on a Surface"
            symbol="⊥ 0.1 A"
            zone="Two parallel planes perpendicular to datum A"
            inspection="Mount on datum A. Level the surface under indicator. FIM must not exceed tolerance."
            note="3D control — also controls flatness. Zone does not need to be rotationally aligned."
            color="#10b981"
          />
          <FactCard
            title="Perpendicularity — Line Elements"
            symbol="⊥ 0.08 A  EACH ELEMENT"
            zone="Series of 2D zones — two parallel lines perpendicular to datum A"
            inspection="Indicator placed normal to surface. Check each line element separately."
            note="Use for curved surfaces (e.g. brackets). 2D so does NOT control flatness globally."
            color="#f59e0b"
          />
        </div>
      </Section>

      <Section title="Angularity">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            <strong>Angularity</strong> is the condition of a surface or axis at a specified basic
            angle (other than 0° or 90°) to the DRF. The tolerance zone is two parallel planes
            at the basic angle. The zone may translate but must remain at the exact basic angle.
          </p>
          <p>
            The ASME Y14.5 standard allows angularity for all orientation tolerances — you may
            use the angularity symbol even for 0° (parallelism) or 90° (perpendicularity) cases.
            This sometimes makes specifications easier to understand.
          </p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
          <strong>Inspection note:</strong> To verify angularity, the part is mounted on the datum
          feature and then tilted to the basic angle using a sine plate. The indicator movement
          on the surface must not exceed the tolerance (max − min).
        </div>
      </Section>

      <Section title="Orientation with Two Datum References">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Often multiple datums must be referenced to fully orient a feature. When two datums
            are referenced, the zone is constrained to both. This is equivalent to specifying
            the part in its functional mounting position.
          </p>
          <p>
            Example: ∠ 0.12 A B — The zone is at the basic angle to the DRF established by A
            (primary) and B (secondary). The part is mounted on A and pushed tight to B before
            inspection.
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-900">
          <strong>Important:</strong> Separate feature control frames with perpendicularity-to-A
          and parallelism-to-B create two different primary datums with different inspection setups.
          This is NOT equivalent to a single FCF referencing A then B.
        </div>
      </Section>

      <Section title="Interactive Orientation Visualizer">
        <p className="text-sm text-slate-500 mb-4">
          Select the orientation type, adjust the tolerance zone width and actual surface deviation.
          Watch the tolerance zone and the PASS/FAIL status update in real time.
        </p>
        <OrientationViz />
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

function OrientationSummaryTable() {
  const rows = [
    { sym: '//', name: 'Parallelism', angle: '0° (parallel)', dim: '3D', canMMC: 'Axis only', color: '#3b82f6' },
    { sym: '⊥', name: 'Perpendicularity', angle: '90°', dim: '3D (or 2D w/ EACH ELEMENT)', canMMC: 'Axis only', color: '#10b981' },
    { sym: '∠', name: 'Angularity', angle: 'Any basic angle', dim: '3D', canMMC: 'Axis only', color: '#f59e0b' },
  ]
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
          <tr>
            <th className="px-4 py-2.5 text-left">Symbol</th>
            <th className="px-4 py-2.5 text-left">Tolerance</th>
            <th className="px-4 py-2.5 text-left">Basic Angle</th>
            <th className="px-4 py-2.5 text-left">2D or 3D</th>
            <th className="px-4 py-2.5 text-left">MMC/LMC applicable?</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50">
              <td className="px-4 py-2.5 font-bold text-xl" style={{ color: row.color }}>{row.sym}</td>
              <td className="px-4 py-2.5 font-medium text-slate-700">{row.name}</td>
              <td className="px-4 py-2.5 text-slate-500">{row.angle}</td>
              <td className="px-4 py-2.5 text-slate-500">{row.dim}</td>
              <td className="px-4 py-2.5 text-slate-500">{row.canMMC}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function HierarchyChart() {
  const levels = [
    { label: 'Location', sym: '⊕', desc: 'Position / Profile — controls translation + rotation + form', color: '#ef4444', width: '100%' },
    { label: 'Orientation', sym: '⊥', desc: 'Parallelism / Perp / Angularity — controls rotation + form only', color: '#f59e0b', width: '75%' },
    { label: 'Form', sym: '⬜', desc: 'Flatness / Straightness / Circularity / Cylindricity — form only', color: '#3b82f6', width: '50%' },
  ]
  return (
    <div className="space-y-2">
      {levels.map((lv, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="w-6 text-lg font-bold text-center" style={{ color: lv.color }}>{lv.sym}</div>
          <div className="flex-1 rounded-lg p-3 text-sm" style={{ background: lv.color + '15', border: `1px solid ${lv.color}40` }}>
            <span className="font-bold" style={{ color: lv.color }}>{lv.label}: </span>
            <span className="text-slate-600 text-xs">{lv.desc}</span>
          </div>
          <div className="text-xs text-slate-400 w-16 text-right">broader ↓</div>
        </div>
      ))}
      <div className="text-xs text-slate-400 mt-2 leading-relaxed">
        Location controls the most DOF. A tighter orientation refines the location. An even tighter form refines orientation.
        Each level must be equal to or tighter than the level above it.
      </div>
    </div>
  )
}

function FactCard({ title, symbol, zone, inspection, note, color }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-start gap-2 mb-3">
        <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: color }} />
        <div className="font-semibold text-sm text-slate-700">{title}</div>
      </div>
      <div className="space-y-2 text-xs">
        <div><span className="font-bold text-slate-500">FCF: </span>
          <span className="font-mono font-bold" style={{ color }}>{symbol}</span></div>
        <div><span className="font-bold text-slate-500">Zone: </span>
          <span className="text-slate-600">{zone}</span></div>
        <div><span className="font-bold text-slate-500">Inspection: </span>
          <span className="text-slate-600">{inspection}</span></div>
        <div className="bg-slate-50 rounded p-2 text-slate-500 leading-relaxed">{note}</div>
      </div>
    </div>
  )
}

function ExerciseSet() {
  const exercises = [
    {
      question: 'What are the three orientation tolerances in ASME Y14.5-2018?',
      options: ['Flatness, Straightness, Circularity', 'Parallelism, Angularity, Perpendicularity', 'Position, Profile, Runout', 'Cylindricity, Flatness, Parallelism'],
      answer: 'Parallelism, Angularity, Perpendicularity',
      explanation: 'The three orientation tolerances are parallelism (//), perpendicularity (⊥), and angularity (∠). They control rotational DOF only — the zone may translate freely.',
    },
    {
      question: 'Are datum feature references always required with orientation tolerances?',
      options: ['No — they can be self-referencing', 'Yes — orientation is always relative to a DRF', 'Only for angularity', 'Only when MMC is used'],
      answer: 'Yes — orientation is always relative to a DRF',
      explanation: 'Orientation tolerances always require at least one datum reference because "angle" has no meaning without a reference. This distinguishes them from form tolerances (flatness, straightness, etc.) which are self-referencing.',
    },
    {
      question: 'Which orientation symbol may be used in place of the other two?',
      options: ['Parallelism (//) — because 0° is default', 'Perpendicularity (⊥) — because 90° is most common', 'Angularity (∠) — because it applies at any basic angle', 'None — all three must use their specific symbol'],
      answer: 'Angularity (∠) — because it applies at any basic angle',
      explanation: 'Angularity can specify any basic angle, including 0° (equivalent to parallelism) and 90° (equivalent to perpendicularity). The standard allows using angularity for all orientation tolerances.',
    },
    {
      question: 'A parallelism tolerance zone is located relative to the datum surface. True or False?',
      options: ['True — it must be at a specific height', 'False — the zone floats in translation, parallel to datum', 'True — it is centered on the basic dimension', 'False — it rotates freely around the datum axis'],
      answer: 'False — the zone floats in translation, parallel to datum',
      explanation: 'Orientation tolerances constrain only rotational DOF. The zone may translate freely (float up/down for parallelism) but must stay at the correct angle. If location must also be controlled, a profile or size tolerance is needed.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-cyan-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</div>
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
                {!isRevealed && <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))} className="text-xs text-cyan-600 hover:underline">Reveal answer</button>}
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
