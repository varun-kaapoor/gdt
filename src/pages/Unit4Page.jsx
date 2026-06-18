import { useState } from 'react'
import DRFSimulator from '../components/simulations/DRFSimulator'

export default function Unit4Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-amber-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-amber-600 mb-1">Unit 4</div>
          <h1 className="text-2xl font-bold text-slate-800">The Datum Reference Frame</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            The coordinate system that all GD&T measurements reference. Learn how primary,
            secondary, and tertiary datum features constrain the 6 degrees of freedom of a part.
          </p>
        </div>
      </div>

      {/* ── Section 1 ── */}
      <Section title="What is a Datum Reference Frame?">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            A <strong>Datum Reference Frame (DRF)</strong> is a theoretical, perfect coordinate
            system — three mutually perpendicular planes (X, Y, Z axes) — established from
            datum features on a part. All geometric tolerances and basic dimensions are referenced
            to this frame.
          </p>
          <p>
            The DRF is <em>established from</em> datum features (the actual imperfect surfaces),
            not the datum features themselves. The DRF is always perfect; the part is not.
            A CMM or fixture uses physical contact points (simulators) on datum features to
            locate and orient the DRF.
          </p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
          <strong>Critical distinction:</strong> A <em>datum</em> is the theoretical perfect
          plane/axis/point. A <em>datum feature</em> is the actual (imperfect) physical surface
          on the part. The datum is established <em>from</em> the datum feature via a
          True Geometric Counterpart (TGC) — a perfect simulator (surface plate, gage pin, etc.).
        </div>
      </Section>

      {/* ── Section 2: DOF ── */}
      <Section title="Six Degrees of Freedom">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            A rigid body in 3D space has <strong>6 degrees of freedom</strong>: 3 translational
            (move along X, Y, Z axes) and 3 rotational (rotate around X, Y, Z axes — often
            called u, v, w). To fully define a part's location and orientation for measurement,
            all 6 must be constrained by the datum reference frame.
          </p>
        </div>
        <DOFTable />
      </Section>

      {/* ── Section 3: Datum feature types ── */}
      <Section title="Primary Datum Feature Types & DOF Constrained">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Different feature geometries constrain different numbers of degrees of freedom.
            A planar surface constrains 3 DOF. A cylindrical feature constrains 4 DOF.
            A spherical feature constrains all 3 translations (0 DOF remaining for rotations).
          </p>
        </div>
        <DatumFeatureTypesTable />
      </Section>

      {/* ── Section 4: 3-2-1 Simulator ── */}
      <Section title="DRF Interactive Simulator">
        <div className="text-sm text-slate-500 mb-4">
          Click the faces and features on the part below to assign them as Primary (A),
          Secondary (B), and Tertiary (C) datums. Watch the degrees of freedom lock down.
        </div>
        <DRFSimulator />
      </Section>

      {/* ── Section 5: DRF Setup examples ── */}
      <Section title="Common DRF Configurations">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DRF_CONFIGS.map((cfg, i) => (
            <DRFConfigCard key={i} {...cfg} />
          ))}
        </div>
      </Section>

      {/* ── Section 6: Datum precedence ── */}
      <Section title="Datum Feature Precedence">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            <strong>Order matters.</strong> In the FCF, datums are listed primary | secondary | tertiary
            from left to right. The primary datum is established first and constrains the most DOF.
            Secondary and tertiary are established next, in sequence.
          </p>
          <p>
            The primary datum controls how the part "rests" — it's typically the largest, most
            stable surface. The secondary stops lateral movement. The tertiary stops the last
            remaining translation.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-4 py-2 border-b border-slate-200">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              3-2-1 Planar Datum Scheme
            </div>
          </div>
          <div className="p-4 grid grid-cols-3 divide-x divide-slate-200 text-center">
            {[
              { rank: 'Primary (A)', points: '3 points', constrained: '3 DOF', detail: '1 translation\n2 rotations', color: '#3b82f6' },
              { rank: 'Secondary (B)', points: '2 points', constrained: '2 DOF', detail: '1 translation\n1 rotation', color: '#f59e0b' },
              { rank: 'Tertiary (C)', points: '1 point', constrained: '1 DOF', detail: '1 translation', color: '#10b981' },
            ].map((item, i) => (
              <div key={i} className="px-3 py-2">
                <div className="font-bold text-xs mb-1" style={{ color: item.color }}>{item.rank}</div>
                <div className="text-lg font-bold text-slate-700">{item.points}</div>
                <div className="text-xs text-slate-500 mb-1">contact minimum</div>
                <div className="text-sm font-semibold" style={{ color: item.color }}>{item.constrained}</div>
                <div className="text-xs text-slate-400 whitespace-pre-line">{item.detail}</div>
              </div>
            ))}
          </div>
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
      <h2 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">{title}</h2>
      {children}
    </section>
  )
}

/* ── DOF Table ── */
function DOFTable() {
  const dofs = [
    { label: 'Tx — Translate X', type: 'Translation', axis: 'X (left/right)', constrained: false },
    { label: 'Ty — Translate Y', type: 'Translation', axis: 'Y (front/back)', constrained: false },
    { label: 'Tz — Translate Z', type: 'Translation', axis: 'Z (up/down)',    constrained: false },
    { label: 'u — Rotate around X', type: 'Rotation', axis: 'X axis (pitch)', constrained: false },
    { label: 'v — Rotate around Y', type: 'Rotation', axis: 'Y axis (roll)',  constrained: false },
    { label: 'w — Rotate around Z', type: 'Rotation', axis: 'Z axis (yaw)',   constrained: false },
  ]
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {dofs.map((dof, i) => (
        <div key={i} className={`rounded-xl border p-3
          ${i < 3 ? 'bg-blue-50 border-blue-200' : 'bg-purple-50 border-purple-200'}`}>
          <div className={`text-xs font-bold uppercase tracking-wide mb-1
            ${i < 3 ? 'text-blue-600' : 'text-purple-600'}`}>
            {dof.type}
          </div>
          <div className="font-mono text-sm font-bold text-slate-700">{dof.label.split(' — ')[0]}</div>
          <div className="text-xs text-slate-500">{dof.axis}</div>
        </div>
      ))}
    </div>
  )
}

/* ── Datum Feature Types Table ── */
function DatumFeatureTypesTable() {
  const types = [
    { type: 'Planar Surface', datum: 'Plane', primary: '3 DOF', dofDetail: '1T + 2R', color: '#dbeafe' },
    { type: 'Width (centerplane)', datum: 'Center Plane', primary: '3 DOF', dofDetail: '1T + 2R', color: '#e0e7ff' },
    { type: 'Cylindrical (hole/shaft)', datum: 'Axis', primary: '4 DOF', dofDetail: '2T + 2R', color: '#dcfce7' },
    { type: 'Spherical', datum: 'Point', primary: '3 DOF (T only)', dofDetail: '3T + 0R', color: '#fef9c3' },
    { type: 'Conical', datum: 'Axis + Plane', primary: '5 DOF', dofDetail: '3T + 2R', color: '#fee2e2' },
  ]
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
          <tr>
            <th className="px-4 py-2.5 text-left">Feature Type</th>
            <th className="px-4 py-2.5 text-left">Datum Established</th>
            <th className="px-4 py-2.5 text-center">Primary DOF Constrained</th>
            <th className="px-4 py-2.5 text-center">Detail</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {types.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50">
              <td className="px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: row.color, border: '1px solid #cbd5e1' }} />
                  <span className="font-medium text-slate-700">{row.type}</span>
                </div>
              </td>
              <td className="px-4 py-2.5 text-slate-500">{row.datum}</td>
              <td className="px-4 py-2.5 text-center">
                <span className="font-bold text-slate-700 text-base">{row.primary}</span>
              </td>
              <td className="px-4 py-2.5 text-center text-xs text-slate-400">{row.dofDetail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ── DRF Config Cards ── */
const DRF_CONFIGS = [
  {
    title: 'Surface · Surface · Surface (3-2-1)',
    datums: ['A: Large flat face', 'B: Front face', 'C: Right face'],
    totalDof: 6,
    note: 'Classic setup for a prismatic (rectangular) part. Used in fixtures and CMM setups.',
    color: '#3b82f6',
  },
  {
    title: 'Cylinder · Surface · Surface',
    datums: ['A: Cylindrical OD or ID (axis)', 'B: End face', 'C: Keyway or flat'],
    totalDof: 6,
    note: 'Common for shafts, tubes, turned parts. The cylinder constrains 4 DOF; face adds 1; flat adds 1.',
    color: '#8b5cf6',
  },
  {
    title: 'Surface · Cylinder · Surface',
    datums: ['A: Large planar face', 'B: Hole (cylindrical)', 'C: Anti-rotation feature'],
    totalDof: 6,
    note: 'Common for plates and flanges. Face constrains 3 DOF; hole constrains 2 more; last surface stops rotation.',
    color: '#10b981',
  },
  {
    title: 'Surface · Two Holes (Pattern)',
    datums: ['A: Large planar face', 'B: Primary hole', 'C: Secondary hole'],
    totalDof: 6,
    note: 'Used for fixture-located parts with two datum holes. Primary hole (pin) constrains X/Y; secondary stops rotation.',
    color: '#f59e0b',
  },
]

function DRFConfigCard({ title, datums, note, color }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-start gap-2 mb-3">
        <div className="w-3 h-3 rounded-full mt-1 flex-shrink-0" style={{ backgroundColor: color }} />
        <div className="font-semibold text-sm text-slate-700">{title}</div>
      </div>
      <div className="space-y-1.5 mb-3">
        {datums.map((d, i) => (
          <div key={i} className="flex gap-2 text-xs">
            <span className="flex-shrink-0 w-4 h-4 rounded-full text-white font-bold flex items-center justify-center text-[9px]"
              style={{ backgroundColor: i === 0 ? '#3b82f6' : i === 1 ? '#f59e0b' : '#10b981' }}>
              {['A', 'B', 'C'][i]}
            </span>
            <span className="text-slate-600">{d}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-400 leading-relaxed">{note}</p>
    </div>
  )
}

/* ── Workshop ── */
function ExerciseSet() {
  const exercises = [
    {
      question: 'A primary planar surface datum constrains how many degrees of freedom?',
      options: ['1 DOF', '2 DOF', '3 DOF', '4 DOF'],
      answer: '3 DOF',
      explanation: 'A primary planar surface constrains 1 translation (normal to the plane) and 2 rotations (the two axes parallel to the plane) — total 3 DOF.',
    },
    {
      question: 'What is the difference between a "datum" and a "datum feature"?',
      options: [
        'They are the same thing',
        'A datum is the perfect theoretical plane/axis; a datum feature is the actual physical surface',
        'A datum is the symbol on the drawing; a datum feature is the measurement',
        'A datum feature only applies to holes',
      ],
      answer: 'A datum is the perfect theoretical plane/axis; a datum feature is the actual physical surface',
      explanation: 'The datum is the perfect theoretical geometry (a plane, axis, or point) established from the datum feature via simulation. The datum feature is the real, imperfect surface on the part. Measurements reference the datum, not the datum feature directly.',
    },
    {
      question: 'In a 3-2-1 datum setup with three planar surfaces, which datum constrains the most degrees of freedom?',
      options: ['Primary', 'Secondary', 'Tertiary', 'All three constrain the same'],
      answer: 'Primary',
      explanation: 'In a 3-2-1 scheme: Primary constrains 3 DOF (3 point contact), Secondary constrains 2 DOF (2 point contact), and Tertiary constrains 1 DOF (1 point contact) — totalling 6 DOF fully constrained.',
    },
    {
      question: 'A cylindrical feature (hole or shaft) used as the PRIMARY datum constrains how many DOF?',
      options: ['2 DOF', '3 DOF', '4 DOF', '5 DOF'],
      answer: '4 DOF',
      explanation: 'A cylindrical primary datum constrains 2 translations (X and Y — perpendicular to the axis) and 2 rotations (u and v — tilting relative to the axis) = 4 DOF. The remaining 2 DOF (Z translation along the axis, and W rotation around the axis) need secondary and tertiary datums.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-amber-500 text-white
                              text-xs font-bold flex items-center justify-center">{i + 1}</div>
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
                {!isRevealed && (
                  <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))}
                    className="text-xs text-amber-600 hover:underline">Reveal answer</button>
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
