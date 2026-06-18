import { useState } from 'react'
import MMCCalculator from '../components/simulations/MMCCalculator'

export default function Unit2Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      <UnitHeader />

      <Section id="rule1" title="Rule #1 — The Envelope Principle">
        <Prose>
          <p>
            <strong>Rule #1</strong> (ASME Y14.5) states: when only a size tolerance is specified,
            the actual feature must conform to an <em>envelope of perfect form at its MMC boundary</em>.
            No element of the surface may extend beyond this boundary.
          </p>
          <p>
            In practice: a shaft dimensioned <code>Ø25 ±0.1</code> must fit within a perfect
            Ø25.1 mm cylindrical envelope (MMC = largest material = largest shaft). As the shaft
            gets smaller (toward LMC = Ø24.9), form errors are permitted — the shaft can bow,
            twist, or be out-of-round, but only within the limits of its actual local size.
          </p>
          <Callout color="amber">
            <strong>Key point:</strong> Rule #1 controls the <em>envelope</em> of a single feature.
            It does NOT control the relationship between different features on the same part.
            That requires geometric tolerances + a datum reference frame.
          </Callout>
        </Prose>

        {/* Rule #1 SVG illustration */}
        <Rule1Diagram />
      </Section>

      <Section id="form-control" title="Limits of Size Also Controls Form">
        <Prose>
          <p>
            Because of Rule #1, a size tolerance implicitly provides form control at the MMC boundary.
            A Ø25 ±0.1 shaft cannot be wavy, bent, or oval as long as it must fit within the
            Ø25.1 perfect envelope.
          </p>
          <p>
            However, this form control only applies at MMC. As the feature approaches LMC (Ø24.9),
            the envelope relaxes and form errors increase. If you need consistent form control
            at all sizes, add an explicit <strong>Flatness</strong>, <strong>Straightness</strong>, or
            <strong>Cylindricity</strong> tolerance.
          </p>
        </Prose>
      </Section>

      <Section id="size-no-interrelationship" title="Size Does NOT Control Interrelationship">
        <Prose>
          <p>
            This is one of the most important concepts in GD&T: <strong>size tolerances alone
            do not control the relationship between different features</strong>. A block with two
            size-toleranced holes has no guaranteed perpendicularity, coaxiality, or positional
            relationship between them.
          </p>
        </Prose>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ExampleCard
            title="Problem: Size Only"
            color="#ef4444"
            svg={<SizeOnlyProblems />}
            body="A part toleranced only with ±0.002 on each dimension allows the part to become
              a parallelogram. The ±1° angle tolerance on all angles means features aren't truly
              square to each other."
          />
          <ExampleCard
            title="Solution: Profile Tolerance"
            color="#22c55e"
            svg={<ProfileSolutionDiagram />}
            body="Adding a Profile of a Surface tolerance establishes a relationship between
              features and a datum. The profile zone forces surfaces to be at basic 90° angles
              to each other and the datum."
          />
        </div>
      </Section>

      <Section id="mmc-lmc" title="MMC, LMC, and Bonus Tolerance">
        <Prose>
          <p>
            <strong>Maximum Material Condition (MMC)</strong> is the condition of a feature where
            it contains the most material: the <em>largest shaft</em> or the <em>smallest hole</em>.
          </p>
          <p>
            <strong>Least Material Condition (LMC)</strong> is the opposite: the <em>smallest
            shaft</em> or the <em>largest hole</em>.
          </p>
          <p>
            When a position tolerance is specified with the MMC modifier (Ⓜ), the tolerance
            applies at MMC size. As the feature departs from MMC toward LMC, an equal amount of
            <strong>bonus tolerance</strong> is added — the zone grows by the same amount the
            feature size changed.
          </p>
        </Prose>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-3">
            <div className="text-xs font-semibold text-amber-800 uppercase tracking-wide">
              Bonus Tolerance Formula
            </div>
          </div>
          <div className="p-4">
            <div className="flex gap-6 flex-wrap items-center text-sm">
              <FormulaBox label="Bonus Tolerance" value="= |Actual Size − MMC Size|" />
              <span className="text-slate-400 text-lg">+</span>
              <FormulaBox label="Stated Tolerance" value="= from FCF" />
              <span className="text-slate-400 text-lg">=</span>
              <FormulaBox label="Total Tolerance" value="bonus + stated" highlight />
            </div>
          </div>
        </div>

        <h3 className="text-sm font-bold text-slate-700 mt-6 mb-3">
          🎛 Interactive Bonus Tolerance Calculator
        </h3>
        <MMCCalculator />
      </Section>

      <Section id="limits-fits" title="System of Limits and Fits">
        <Prose>
          <p>
            The <strong>Limits and Fits</strong> system (ISO 286) provides standardized size
            tolerances for mating features — shafts and holes. Fit types:
          </p>
        </Prose>
        <FitsTable />
      </Section>

      <Section id="exercises" title="Workshop Exercises">
        <ExerciseSet unit={2} />
      </Section>
    </div>
  )
}

/* ── Sub-components ── */

function UnitHeader() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200">
      <div className="h-2 bg-purple-500" />
      <div className="bg-white p-6">
        <div className="text-xs font-semibold text-purple-600 mb-1">Unit 2</div>
        <h1 className="text-2xl font-bold text-slate-800">Limits of Size</h1>
        <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
          Rule #1 (the Envelope Principle), what size tolerances actually control, how MMC/LMC
          modifiers unlock bonus tolerance, and why size alone is insufficient for locating features.
        </p>
      </div>
    </div>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-4">
      <h2 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-200">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Prose({ children }) {
  return (
    <div className="space-y-3 text-sm text-slate-600 leading-relaxed mb-4">
      {children}
    </div>
  )
}

function Callout({ color, children }) {
  const colors = {
    blue:   'bg-blue-50 border-blue-200 text-blue-900',
    amber:  'bg-amber-50 border-amber-200 text-amber-900',
    green:  'bg-green-50 border-green-200 text-green-900',
  }
  return (
    <div className={`rounded-lg border p-3 text-sm ${colors[color] || colors.blue}`}>
      {children}
    </div>
  )
}

function ExampleCard({ title, color, svg, body }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
        <div className="font-semibold text-sm text-slate-700">{title}</div>
      </div>
      <div className="flex justify-center mb-3">{svg}</div>
      <p className="text-xs text-slate-500 leading-relaxed">{body}</p>
    </div>
  )
}

function FormulaBox({ label, value, highlight }) {
  return (
    <div className={`rounded-lg p-3 border ${highlight ? 'bg-blue-50 border-blue-300' : 'bg-slate-50 border-slate-200'}`}>
      <div className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">{label}</div>
      <div className={`font-mono text-sm font-bold ${highlight ? 'text-blue-700' : 'text-slate-700'}`}>{value}</div>
    </div>
  )
}

/* ── Rule #1 Diagram ── */
function Rule1Diagram() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="text-xs font-semibold text-slate-500 mb-3">
        Rule #1: Shaft at MMC must have perfect form — form errors only allowed as shaft shrinks
      </div>
      <svg width="100%" viewBox="0 0 420 140">
        {/* MMC shaft: perfect cylinder */}
        <g>
          <text x="60" y="15" textAnchor="middle" fontSize="9" fill="#1d4ed8" fontWeight="600">MMC (Ø25.1 max)</text>
          <rect x="10" y="25" width="100" height="30" rx="2" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="1.5" />
          <text x="60" y="44" textAnchor="middle" fontSize="8" fill="#1d4ed8">Perfect form required</text>
          <text x="60" y="68" textAnchor="middle" fontSize="8" fill="#22c55e">✓ PASS</text>
        </g>

        {/* Mid-size shaft: slight bow */}
        <g>
          <text x="210" y="15" textAnchor="middle" fontSize="9" fill="#64748b" fontWeight="600">Mid-size (Ø25.0)</text>
          <path d="M 160 25 Q 175 18 210 25 Q 245 32 260 25 L 260 55 Q 245 62 210 55 Q 175 48 160 55 Z"
            fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          <text x="210" y="70" textAnchor="middle" fontSize="8" fill="#22c55e">✓ Some bow allowed</text>
        </g>

        {/* LMC shaft: more bow */}
        <g>
          <text x="360" y="15" textAnchor="middle" fontSize="9" fill="#dc2626" fontWeight="600">LMC (Ø24.9 min)</text>
          <path d="M 310 30 Q 325 15 360 25 Q 395 35 410 28 L 410 55 Q 395 68 360 58 Q 325 48 310 52 Z"
            fill="#fee2e2" stroke="#dc2626" strokeWidth="1.5" />
          <text x="360" y="75" textAnchor="middle" fontSize="8" fill="#dc2626">More form error permitted</text>
        </g>

        {/* Envelope boundary at MMC */}
        <rect x="10" y="25" width="100" height="30" rx="2"
          fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 2" />

        {/* Arrow */}
        <line x1="115" y1="40" x2="155" y2="40" stroke="#94a3b8" strokeWidth="1" markerEnd="url(#arrow)" />
        <line x1="265" y1="40" x2="305" y2="40" stroke="#94a3b8" strokeWidth="1" />

        <text x="135" y="36" textAnchor="middle" fontSize="8" fill="#94a3b8">departing</text>
        <text x="285" y="36" textAnchor="middle" fontSize="8" fill="#94a3b8">from MMC →</text>
      </svg>
    </div>
  )
}

/* ── Placeholder SVGs ── */
function SizeOnlyProblems() {
  return (
    <svg width="140" height="100" viewBox="0 0 140 100">
      {/* Skewed rectangle */}
      <polygon points="20,20 100,15 110,75 30,80"
        fill="#fecaca" stroke="#dc2626" strokeWidth="1.5" />
      <text x="65" y="50" textAnchor="middle" fontSize="8" fill="#dc2626">parallelogram allowed</text>
      {/* ±1° angle indicator */}
      <text x="15" y="90" fontSize="8" fill="#94a3b8">UNLESS SPECIFIED: ALL ANGLES ±1°</text>
    </svg>
  )
}

function ProfileSolutionDiagram() {
  return (
    <svg width="140" height="100" viewBox="0 0 140 100">
      {/* Proper rectangle with profile zone */}
      <rect x="20" y="15" width="80" height="60" fill="#bbf7d0" stroke="#22c55e" strokeWidth="2" />
      <rect x="16" y="11" width="88" height="68" fill="none" stroke="#15803d" strokeWidth="1" strokeDasharray="3 2" />
      <text x="60" y="50" textAnchor="middle" fontSize="8" fill="#15803d">profile zone</text>
      <text x="60" y="60" textAnchor="middle" fontSize="8" fill="#15803d">forces 90° angles</text>
    </svg>
  )
}

/* ── Limits and Fits table ── */
function FitsTable() {
  const fits = [
    { type: 'Clearance Fit', desc: 'Hole always larger than shaft. Always a gap.', example: 'Loose rotating parts, sliding guides', color: '#dbeafe' },
    { type: 'Transition Fit', desc: 'May result in clearance or interference depending on actual sizes.', example: 'Locating pins, precise sliding fits', color: '#fef3c7' },
    { type: 'Interference Fit', desc: 'Shaft always larger than hole. Requires force to assemble.', example: 'Press fits, shrink fits, permanent joints', color: '#fee2e2' },
  ]
  return (
    <div className="space-y-2">
      {fits.map((f, i) => (
        <div key={i} className="flex gap-4 rounded-xl border border-slate-200 overflow-hidden">
          <div className="w-24 flex-shrink-0 flex items-center justify-center p-3 text-center text-xs font-bold text-slate-700"
            style={{ backgroundColor: f.color }}>
            {f.type}
          </div>
          <div className="p-3">
            <div className="text-sm text-slate-700">{f.desc}</div>
            <div className="text-xs text-slate-400 mt-0.5">Examples: {f.example}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ── Workshop Exercises ── */
function ExerciseSet({ unit }) {
  const exercises = EXERCISES[unit] || []
  const [answers, setAnswers] = useState({})
  const [revealed, setRevealed] = useState({})

  return (
    <div className="space-y-4">
      {exercises.map((ex, i) => {
        const userAnswer = answers[i]
        const isRevealed = revealed[i]
        const isCorrect = userAnswer === ex.answer
        return (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-800 text-white
                              text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </div>
              <div className="flex-1 space-y-3">
                <div className="text-sm font-medium text-slate-700">{ex.question}</div>
                <div className="flex flex-wrap gap-2">
                  {ex.options.map((opt, j) => (
                    <button key={j} disabled={isRevealed}
                      onClick={() => setAnswers(prev => ({ ...prev, [i]: opt }))}
                      className={`px-3 py-1.5 text-xs rounded-lg border font-medium transition-all
                        ${isRevealed && opt === ex.answer ? 'bg-green-100 border-green-400 text-green-800'
                          : isRevealed && opt === userAnswer && !isCorrect ? 'bg-red-100 border-red-400 text-red-800'
                          : userAnswer === opt ? 'bg-blue-100 border-blue-400 text-blue-800'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-slate-500'}`}>
                      {opt}
                    </button>
                  ))}
                </div>
                {!isRevealed && (
                  <button onClick={() => setRevealed(prev => ({ ...prev, [i]: true }))}
                    className="text-xs text-blue-500 hover:text-blue-700 underline">
                    Reveal answer
                  </button>
                )}
                {isRevealed && (
                  <div className="text-xs p-3 rounded-lg bg-slate-50 text-slate-600">
                    <strong>Answer: {ex.answer}</strong> — {ex.explanation}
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

const EXERCISES = {
  2: [
    {
      question: 'A shaft is dimensioned Ø20 ±0.2. What is the MMC size?',
      options: ['Ø19.8', 'Ø20.0', 'Ø20.2', 'Ø20.4'],
      answer: 'Ø20.2',
      explanation: 'For a shaft (external feature), MMC = maximum material = largest size = nominal + upper tolerance = 20 + 0.2 = 20.2mm.',
    },
    {
      question: 'A hole is dimensioned Ø12 ±0.3 with a position tolerance of Ø0.6Ⓜ. What is the maximum bonus tolerance when the hole is at its LMC size?',
      options: ['0.0', '0.3', '0.6', '1.2'],
      answer: '0.6',
      explanation: 'LMC for a hole = largest hole = 12.3mm. MMC = 11.7mm. Bonus = |12.3 − 11.7| = 0.6mm. Total position tolerance at LMC = 0.6 + 0.6 = 1.2mm diameter.',
    },
  ],
}
