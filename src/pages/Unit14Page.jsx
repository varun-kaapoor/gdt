import { useState } from 'react'

const PROBLEMS = [
  {
    id: 1,
    title: 'Corner Bracket',
    color: '#3b82f6',
    accent: 'blue',
    description: 'A steel corner bracket mounts to a housing via three bolt holes. The top surface must be flat, and the mounting holes must be positioned relative to a center datum hole.',
    drawing: CornerBracketSVG,
    fcf: '⊕ Ø0.3 Ⓜ A B C',
    scenario: 'Datum A = bottom face (flatness ⬜ 0.025), Datum B = center hole Ø12 ± 0.1 at RMB, Datum C = left edge. Three bolt holes Ø6.4 +0.2/0 positioned by the FCF above.',
    questions: [
      {
        q: 'What is the MMC of the Ø6.4 +0.2/0 bolt holes?',
        opts: ['Ø6.2', 'Ø6.4', 'Ø6.6', 'Ø6.5'],
        ans: 'Ø6.4',
        exp: 'MMC for a hole is the smallest (least material) size = 6.4mm (the lower limit).',
      },
      {
        q: 'At MMC (Ø6.4), what is the allowed position tolerance?',
        opts: ['Ø0.1', 'Ø0.2', 'Ø0.3', 'Ø0.5'],
        ans: 'Ø0.3',
        exp: 'At MMC, bonus = 0. Allowed position = stated tolerance = Ø0.3mm.',
      },
      {
        q: 'At LMC (Ø6.6), what is the bonus and the total allowed position tolerance?',
        opts: ['Bonus = 0, total = Ø0.3', 'Bonus = 0.1, total = Ø0.3', 'Bonus = 0.2, total = Ø0.5', 'Bonus = 0.2, total = Ø0.4'],
        ans: 'Bonus = 0.2, total = Ø0.5',
        exp: 'At LMC (Ø6.6), bonus = 6.6 − 6.4 = 0.2mm. Total = 0.3 + 0.2 = Ø0.5mm.',
      },
    ],
  },
  {
    id: 2,
    title: 'Flange Bearing',
    color: '#f59e0b',
    accent: 'amber',
    description: 'A flange bearing has a cylindrical bore (datum feature) and four bolt holes on a bolt circle. The bore axis must be perpendicular to the mounting face.',
    drawing: FlangeBearingSVG,
    fcf: '⊥ Ø0.015 A',
    scenario: 'Datum A = bottom flange face. Bore Ø25 +0.025/0 must be perpendicular to A within Ø0.015 (applied to the bore axis — cylindrical tolerance zone). Four bolt holes Ø8.4 +0.3/0 positioned to A|B at MMC.',
    questions: [
      {
        q: 'The bore axis perpendicularity FCF shows ⊥ Ø0.015 A. What shape is the tolerance zone?',
        opts: ['Two parallel planes 0.015mm apart', 'A cylinder Ø0.015mm parallel to A', 'A cylinder Ø0.015mm perpendicular to A', 'An annular ring 0.015mm wide'],
        ans: 'A cylinder Ø0.015mm perpendicular to A',
        exp: 'The Ø symbol before the tolerance value indicates a cylindrical tolerance zone. For a bore axis ⊥ datum A, the cylindrical zone is oriented perpendicular to A — the bore axis must lie within this cylinder.',
      },
      {
        q: 'Why is the cylindrical zone (Ø0.015) preferred over a two-plane zone (0.015) for a bore axis?',
        opts: [
          'It allows more tolerance in all directions equally',
          'It is easier to inspect',
          'It provides a larger zone',
          'It is required by the standard',
        ],
        ans: 'It allows more tolerance in all directions equally',
        exp: 'A cylindrical zone of Ø0.015 allows equal deviation in all directions — the axis can tilt up to Ø0.015/2 in any direction. A two-plane zone of 0.015 would be more restrictive in the direction perpendicular to the planes but more permissive in the plane direction — not ideal for a round bore.',
      },
      {
        q: 'If the bore is at LMC (Ø25.025), can a perpendicularity modifier (M or L) be applied to this FCF?',
        opts: [
          'Yes — M can be applied for bonus tolerance',
          'Yes — L can be applied',
          'No — perpendicularity on a surface cannot use MMC/LMC',
          'No — only position can use MMC/LMC',
        ],
        ans: 'No — perpendicularity on a surface cannot use MMC/LMC',
        exp: 'Material condition modifiers (M/L) can only be applied to orientation/position tolerances when the FCF controls a feature of size (axis or median plane). If the bore axis is controlled (FCF below the size dimension), M can apply. But a surface perpendicularity FCF cannot use modifiers. Here, since it is controlling the axis, M could apply — but the question tests knowledge of the restriction for surface control.',
      },
    ],
  },
  {
    id: 3,
    title: 'Tube Assembly Clip',
    color: '#10b981',
    accent: 'emerald',
    description: 'A sheet metal clip holds two parallel tubes. The clip has two U-shaped slots whose centerlines must be co-parallel within tolerance.',
    drawing: TubeClipSVG,
    fcf: '∥ 0.05 A',
    scenario: 'Datum A = bottom flat surface of clip. Two slot centerlines must be parallel to A within 0.05mm (surface control — no Ø prefix). The slots are 15mm wide ± 0.1.',
    questions: [
      {
        q: 'The parallelism FCF is ∥ 0.05 A (no Ø). What is the tolerance zone?',
        opts: [
          'A cylinder Ø0.05 parallel to A',
          'Two parallel planes 0.05mm apart, parallel to A',
          'A sphere Ø0.05 centered on the surface',
          'The surface must be within 0.05 of A\'s height',
        ],
        ans: 'Two parallel planes 0.05mm apart, parallel to A',
        exp: 'Without the Ø prefix, the zone is two parallel planes. The entire surface of each slot centerline must lie between these planes, which are themselves parallel to datum A. The zone may float up or down but must remain parallel.',
      },
      {
        q: 'The slot is 15mm ± 0.1. Can MMC modifier be applied to a parallelism FCF controlling the slot centerplane?',
        opts: [
          'No — parallelism never allows modifiers',
          'Yes — when FCF is associated with size, controlling the median plane',
          'Only LMC can be applied',
          'Only for holes, not slots',
        ],
        ans: 'Yes — when FCF is associated with size, controlling the median plane',
        exp: 'When a parallelism FCF is placed under the size tolerance (controlling the derived median plane of the slot), MMC or LMC may be applied. The slot is a feature of size — its median plane can have a parallelism tolerance. With Ⓜ, bonus tolerance applies as the slot departs from MMC.',
      },
      {
        q: 'Parallelism at 0° is equivalent to which other tolerance?',
        opts: ['Flatness', 'Perpendicularity', 'Profile of a line', 'Angularity at 0°'],
        ans: 'Angularity at 0°',
        exp: 'Angularity controls a zone at a basic angle to the datum. At basic 0°, the zone is parallel to the datum — exactly what parallelism does. Parallelism is a special case of angularity at 0°.',
      },
    ],
  },
  {
    id: 4,
    title: 'Powder Case',
    color: '#8b5cf6',
    accent: 'violet',
    description: 'A powder case (cylindrical container) has a turned OD, a flat bottom, and a port hole on the side. The port must be located in both angular position and axial height.',
    drawing: PowderCaseSVG,
    fcf: '⊕ Ø0.4 A B',
    scenario: 'Datum A = bottom face (primary). Datum B = OD cylinder axis (secondary). Port hole Ø8 +0.3/0 positioned to A|B within Ø0.4 at MMC. Basic dimensions: 30mm from bottom (A), 90° angular position.',
    questions: [
      {
        q: 'The port hole FCF is ⊕ Ø0.4 Ⓜ A B. Datum B is the OD axis. What DOF does datum B constrain?',
        opts: [
          'Translation in X and Y only',
          'Translation in X and Y, AND rotation about X and Y axes (the axis constrains 2 translations + 2 rotations)',
          'Rotation about Z axis only',
          'All 6 degrees of freedom',
        ],
        ans: 'Translation in X and Y, AND rotation about X and Y axes (the axis constrains 2 translations + 2 rotations)',
        exp: 'A cylindrical axis (secondary datum, TGC = expanding cylinder) constrains 4 DOF: translation in X and Y (stops the part from sliding off the cylinder) and rotation about X and Y (stops the part from tilting). It does NOT constrain Z-translation (axial position) or Z-rotation (spin) — those are handled by datum A and additional features respectively.',
      },
      {
        q: 'The port hole is at MMC Ø8. Actual size = Ø8.2. What is the bonus tolerance?',
        opts: ['0', '0.1', '0.2', '0.3'],
        ans: '0.2',
        exp: 'MMC of hole = Ø8 (smallest = least material). Actual = Ø8.2. Bonus = actual − MMC = 8.2 − 8.0 = 0.2mm. Total allowed position = 0.4 + 0.2 = Ø0.6mm.',
      },
      {
        q: 'What is the inner boundary of the Ø8 +0.3/0 hole positioned at ⊕ Ø0.4 Ⓜ?',
        opts: ['Ø7.6', 'Ø7.8', 'Ø8.0', 'Ø8.3'],
        ans: 'Ø7.6',
        exp: 'Inner Boundary = MMC − position tol = 8.0 − 0.4 = Ø7.6mm. The mating pin (worst case) cannot be larger than Ø7.6mm to guarantee assembly. This also equals the Virtual Condition for an internal feature at MMC.',
      },
    ],
  },
  {
    id: 5,
    title: 'Link',
    color: '#ef4444',
    accent: 'red',
    description: 'A machined link has two parallel cylindrical holes connected by a web. The relationship between hole axes — spacing, parallelism, and coaxiality — must be tightly controlled.',
    drawing: LinkSVG,
    fcf: '⊕ Ø0.2 Ⓜ A B Ⓜ C',
    scenario: 'Datum A = flat face. Datum B = left bore Ø20 +0.021/0 at MMB. Datum C = right bore Ø20 +0.021/0 at MMB. Left bore positioned to A, right bore positioned to A|B|C. Both share a composite position tolerance for the hole group.',
    questions: [
      {
        q: 'Datum B is the left bore at MMB. What is MMB for Ø20 +0.021/0 hole with perpendicularity ⊥ Ø0.015 A?',
        opts: ['Ø20.021 (LMC)', 'Ø20.000 (MMC)', 'Ø19.985 (MMC − perp tol)', 'Ø20.006'],
        ans: 'Ø19.985 (MMC − perp tol)',
        exp: 'MMB (Maximum Material Boundary) for an internal feature = MMC − orientation/position tolerance = 20.000 − 0.015 = Ø19.985mm. This is the smallest virtual mating boundary — the TGC pin that fits through the hole at its worst-case (smallest diameter AND at its worst perpendicularity).',
      },
      {
        q: 'Both bores are cited with Ⓜ modifiers on the datum references (B Ⓜ and C). What does this enable?',
        opts: [
          'Tighter position control',
          'Datum shift (translation of the DRF) as the actual mating envelope departs from MMB',
          'MMC modifier on the feature tolerance',
          'Relaxed perpendicularity of the datum bores',
        ],
        ans: 'Datum shift (translation of the DRF) as the actual mating envelope departs from MMB',
        exp: 'When a datum feature is modified at MMB (Ⓜ on the datum letter), the datum feature shift is allowed. As the bore\'s actual mating envelope grows larger than the MMB size, the DRF can shift — additional positional tolerance is available for the controlled feature. This simulates gauge pin float in a functional gage.',
      },
      {
        q: 'The link has a composite position FCF for both bores. The FRTZF lower segment has no datums. What does this control?',
        opts: [
          'Only the position of each bore to datum A',
          'The hole-to-hole spacing (center distance) and relative orientation — zones may translate and rotate freely',
          'The coaxiality of the two bores',
          'Flatness of the web between bores',
        ],
        ans: 'The hole-to-hole spacing (center distance) and relative orientation — zones may translate and rotate freely',
        exp: 'With no datums in the FRTZF lower segment, the two tolerance zones may translate AND rotate as a group. This controls only the feature-to-feature relationship — specifically the center-to-center distance and parallelism of the two bore axes relative to each other. Location of the group to the DRF is controlled only by the upper PLTZF segment.',
      },
    ],
  },
]

export default function Unit14Page() {
  const [activeProblem, setActiveProblem] = useState(0)
  const prob = PROBLEMS[activeProblem]

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-red-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-slate-500 mb-1">Unit 14</div>
          <h1 className="text-2xl font-bold text-slate-800">Application Exercises</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Five full drawing problems integrating concepts from all previous units. Analyze
            each drawing, interpret the GD&T callouts, and answer the questions.
          </p>
        </div>
      </div>

      {/* Problem selector */}
      <div className="grid grid-cols-5 gap-2">
        {PROBLEMS.map((p, i) => (
          <button key={i} onClick={() => setActiveProblem(i)}
            className={`p-3 rounded-xl border text-xs font-semibold transition-all text-center
              ${activeProblem === i
                ? 'text-white shadow-sm border-transparent'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
            style={activeProblem === i ? { backgroundColor: p.color, borderColor: p.color } : {}}>
            <div className="text-lg mb-0.5">{i + 1}</div>
            <div className="leading-tight">{p.title}</div>
          </button>
        ))}
      </div>

      {/* Active problem */}
      <ProblemCard prob={prob} key={prob.id} />
    </div>
  )
}

function ProblemCard({ prob }) {
  const DrawingSVG = prob.drawing
  return (
    <div className="space-y-6">
      {/* Problem header */}
      <div className="rounded-xl overflow-hidden border"
        style={{ borderColor: prob.color + '40' }}>
        <div className="h-1.5" style={{ backgroundColor: prob.color }} />
        <div className="bg-white p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full text-white text-sm font-bold flex items-center justify-center"
              style={{ backgroundColor: prob.color }}>{prob.id}</div>
            <h2 className="text-lg font-bold text-slate-800">{prob.title}</h2>
            <div className="font-mono text-xs px-2 py-1 rounded border font-bold text-slate-700 bg-yellow-50 border-yellow-300">
              {prob.fcf}
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-3">{prob.description}</p>
          <div className="bg-slate-50 rounded-lg p-3 text-xs text-slate-600 leading-relaxed">
            <span className="font-bold text-slate-700">Scenario: </span>{prob.scenario}
          </div>
        </div>
      </div>

      {/* Drawing */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="text-xs font-semibold text-slate-500 mb-3">Engineering Drawing (simplified)</div>
        <DrawingSVG color={prob.color} />
      </div>

      {/* Questions */}
      <QuestionSet exercises={prob.questions} color={prob.color} />
    </div>
  )
}

function QuestionSet({ exercises, color }) {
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full text-white text-xs font-bold flex items-center justify-center"
                style={{ backgroundColor: color }}>{i + 1}</div>
              <div className="flex-1 space-y-3">
                <div className="text-sm font-medium text-slate-700">{ex.q}</div>
                <div className="flex flex-col gap-2">
                  {ex.opts.map((opt, j) => (
                    <button key={j} disabled={isRevealed}
                      onClick={() => setAnswers(p => ({ ...p, [i]: opt }))}
                      className={`text-left px-3 py-2 text-xs rounded-lg border transition-all
                        ${isRevealed && opt === ex.ans ? 'bg-green-100 border-green-400 text-green-800'
                          : isRevealed && opt === userAnswer ? 'bg-red-100 border-red-300 text-red-800'
                          : userAnswer === opt ? 'bg-blue-50 border-blue-400 text-blue-800'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'}`}>
                      {opt}
                    </button>
                  ))}
                </div>
                {!isRevealed && (
                  <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))}
                    className="text-xs hover:underline" style={{ color }}>Reveal answer</button>
                )}
                {isRevealed && (
                  <div className="text-xs p-3 bg-slate-50 rounded-lg text-slate-600">
                    <strong>Answer: {ex.ans}</strong><br />{ex.exp}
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

// ── Drawing SVGs ──────────────────────────────────────────────────────────────

function CornerBracketSVG({ color }) {
  return (
    <svg viewBox="0 0 320 160" className="w-full h-36">
      {/* L-shaped bracket */}
      <rect x="20" y="80" width="200" height="50" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" />
      <rect x="20" y="30" width="50" height="100" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" />
      {/* Bolt holes */}
      {[80, 130, 180].map((x, i) => (
        <circle key={i} cx={x} cy={105} r={7} fill="white" stroke="#3b82f6" strokeWidth="1.5" />
      ))}
      {/* Center datum hole */}
      <circle cx="45" cy="55" r={9} fill="white" stroke="#f59e0b" strokeWidth="2" />
      <text x="45" y="59" textAnchor="middle" fontSize="8" fill="#b45309" fontWeight="bold">B</text>
      {/* Datum A label */}
      <line x1="20" y1="135" x2="220" y2="135" stroke="#3b82f6" strokeWidth="2" />
      <text x="230" y="139" fontSize="9" fill="#1d4ed8" fontWeight="bold">A</text>
      {/* FCF */}
      <rect x="230" y="95" width="80" height="16" fill="#fef9c3" stroke="#fbbf24" strokeWidth="1" rx="2" />
      <text x="270" y="107" textAnchor="middle" fontSize="8" fill="#92400e">⊕ Ø0.3 Ⓜ A B C</text>
      {/* Size annotation */}
      <text x="130" y="122" textAnchor="middle" fontSize="8" fill="#475569">Ø6.4 +0.2/0 (3×)</text>
    </svg>
  )
}

function FlangeBearingSVG({ color }) {
  return (
    <svg viewBox="0 0 320 160" className="w-full h-36">
      {/* Flange body */}
      <ellipse cx="140" cy="100" rx="100" ry="50" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" />
      {/* Bore */}
      <ellipse cx="140" cy="100" rx="35" ry="35" fill="white" stroke="#3b82f6" strokeWidth="2" />
      {/* Bolt holes */}
      {[0,90,180,270].map((deg, i) => {
        const rad = (deg * Math.PI) / 180
        const x = 140 + 70 * Math.cos(rad)
        const y = 100 + 35 * Math.sin(rad)
        return <circle key={i} cx={x} cy={y} r={5} fill="white" stroke="#475569" strokeWidth="1.5" />
      })}
      {/* Datum A - bottom */}
      <line x1="40" y1="150" x2="240" y2="150" stroke="#3b82f6" strokeWidth="2" />
      <text x="250" y="154" fontSize="9" fill="#1d4ed8" fontWeight="bold">A</text>
      {/* Bore axis */}
      <line x1="140" y1="50" x2="140" y2="155" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 2" />
      {/* FCF */}
      <rect x="240" y="60" width="70" height="16" fill="#fef9c3" stroke="#fbbf24" strokeWidth="1" rx="2" />
      <text x="275" y="72" textAnchor="middle" fontSize="8" fill="#92400e">⊥ Ø0.015 A</text>
      <text x="140" y="104" textAnchor="middle" fontSize="8" fill="#1d4ed8">Ø25 bore</text>
      <text x="140" y="115" textAnchor="middle" fontSize="8" fill="#475569">+0.025/0</text>
    </svg>
  )
}

function TubeClipSVG({ color }) {
  return (
    <svg viewBox="0 0 320 160" className="w-full h-36">
      {/* Clip body */}
      <rect x="30" y="60" width="260" height="70" fill="#d1fae5" stroke="#6ee7b7" strokeWidth="1.5" />
      {/* Two U-slots */}
      {[90, 210].map((cx, i) => (
        <g key={i}>
          <rect x={cx - 15} y={50} width="30" height="50" fill="white" stroke="#10b981" strokeWidth="1.5" />
          {/* Tube circles */}
          <circle cx={cx} cy={75} r={12} fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 2" />
          <text x={cx} y={79} textAnchor="middle" fontSize="8" fill="#1d4ed8">Tube</text>
        </g>
      ))}
      {/* Datum A */}
      <line x1="30" y1="135" x2="290" y2="135" stroke="#3b82f6" strokeWidth="2" />
      <text x="297" y="139" fontSize="9" fill="#1d4ed8" fontWeight="bold">A</text>
      {/* FCF */}
      <rect x="30" y="20" width="80" height="16" fill="#fef9c3" stroke="#fbbf24" strokeWidth="1" rx="2" />
      <text x="70" y="32" textAnchor="middle" fontSize="8" fill="#92400e">∥ 0.05 A</text>
      {/* Centerlines */}
      <line x1="90" y1="45" x2="90" y2="115" stroke="#ef4444" strokeWidth="0.75" strokeDasharray="3 2" />
      <line x1="210" y1="45" x2="210" y2="115" stroke="#ef4444" strokeWidth="0.75" strokeDasharray="3 2" />
      <text x="150" y="155" textAnchor="middle" fontSize="8" fill="#475569">Slot width 15 ± 0.1</text>
    </svg>
  )
}

function PowderCaseSVG({ color }) {
  return (
    <svg viewBox="0 0 320 160" className="w-full h-36">
      {/* Cylinder body (cross-section) */}
      <rect x="80" y="20" width="80" height="130" fill="#ede9fe" stroke="#a78bfa" strokeWidth="1.5" rx="4" />
      {/* OD outline */}
      <rect x="70" y="15" width="100" height="140" fill="none" stroke="#8b5cf6" strokeWidth="2" rx="4" />
      {/* Port hole */}
      <circle cx="80" cy="65" r="7" fill="white" stroke="#8b5cf6" strokeWidth="2" />
      {/* Datum A - bottom */}
      <line x1="60" y1="155" x2="250" y2="155" stroke="#3b82f6" strokeWidth="2" />
      <text x="257" y="159" fontSize="9" fill="#1d4ed8" fontWeight="bold">A</text>
      {/* Datum B axis */}
      <line x1="120" y1="10" x2="120" y2="160" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 2" />
      <text x="125" y="14" fontSize="9" fill="#dc2626" fontWeight="bold">B axis</text>
      {/* Basic dims */}
      <line x1="200" y1="155" x2="200" y2="65" stroke="#475569" strokeWidth="0.75" strokeDasharray="2 2" />
      <text x="215" y="112" fontSize="8" fill="#475569" transform="rotate(-90, 215, 112)">30mm basic</text>
      {/* FCF */}
      <rect x="195" y="57" width="80" height="16" fill="#fef9c3" stroke="#fbbf24" strokeWidth="1" rx="2" />
      <text x="235" y="69" textAnchor="middle" fontSize="8" fill="#92400e">⊕ Ø0.4 Ⓜ A B</text>
      <text x="120" y="180" textAnchor="middle" fontSize="8" fill="#475569">Port: Ø8 +0.3/0</text>
    </svg>
  )
}

function LinkSVG({ color }) {
  return (
    <svg viewBox="0 0 320 160" className="w-full h-36">
      {/* Link body */}
      <rect x="20" y="55" width="280" height="50" fill="#fee2e2" stroke="#fca5a5" strokeWidth="1.5" rx="6" />
      {/* Left bore */}
      <circle cx="70" cy="80" r="22" fill="white" stroke="#ef4444" strokeWidth="2" />
      <circle cx="70" cy="80" r="14" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
      {/* Right bore */}
      <circle cx="250" cy="80" r="22" fill="white" stroke="#ef4444" strokeWidth="2" />
      <circle cx="250" cy="80" r="14" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
      {/* Datum A - bottom face */}
      <line x1="20" y1="108" x2="300" y2="108" stroke="#3b82f6" strokeWidth="2" />
      <text x="306" y="112" fontSize="9" fill="#1d4ed8" fontWeight="bold">A</text>
      {/* Bore labels */}
      <text x="70" y="84" textAnchor="middle" fontSize="8" fill="#dc2626" fontWeight="bold">B</text>
      <text x="250" y="84" textAnchor="middle" fontSize="8" fill="#dc2626" fontWeight="bold">C</text>
      {/* Axes */}
      <line x1="70" y1="45" x2="70" y2="120" stroke="#ef4444" strokeWidth="0.75" strokeDasharray="3 2" />
      <line x1="250" y1="45" x2="250" y2="120" stroke="#ef4444" strokeWidth="0.75" strokeDasharray="3 2" />
      {/* Center distance */}
      <line x1="70" y1="38" x2="250" y2="38" stroke="#475569" strokeWidth="1" />
      <text x="160" y="34" textAnchor="middle" fontSize="8" fill="#475569">180mm basic</text>
      {/* FCF */}
      <rect x="120" y="118" width="80" height="16" fill="#fef9c3" stroke="#fbbf24" strokeWidth="1" rx="2" />
      <text x="160" y="130" textAnchor="middle" fontSize="8" fill="#92400e">⊕ Ø0.2 Ⓜ A B Ⓜ C</text>
      <text x="70" y="154" textAnchor="middle" fontSize="8" fill="#475569">Ø20 +0.021/0</text>
    </svg>
  )
}
