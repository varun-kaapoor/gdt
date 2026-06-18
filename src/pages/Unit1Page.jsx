import { useState } from 'react'
import { gdtSymbols, CATEGORIES } from '../data/symbols'
import GDTSymbolSVG from '../components/ui/GDTSymbolSVG'
import FCFBuilder from '../components/simulations/FCFBuilder'
import FormToleranceViz from '../components/simulations/FormToleranceViz'

export default function Unit1Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      <UnitHeader
        number="Unit 1"
        title="Introduction — Symbols & Terms"
        color="#3b82f6"
        summary="The language of GD&T: symbols, feature control frames, tolerance zones, and the
          fundamental rules every engineer needs to read and write engineering drawings."
        topics={[
          'GD&T Overview & History',
          'ASME Y14.5-2018 Standard',
          '14 Characteristic Symbols',
          'Feature Control Frame (FCF)',
          'Tolerance Zone Shapes',
          'Material Conditions (MMC/LMC)',
          'Fundamental Rules',
        ]}
      />

      {/* ── Section 1: What is GD&T ── */}
      <Section id="intro" title="What is GD&T?">
        <Prose>
          <p>
            Geometric Dimensioning and Tolerancing (GD&T) is an international engineering language
            that uses <strong>symbols and feature control frames</strong> — rather than words — to
            define the allowable geometry of a part. It specifies the form, orientation, and location
            of part features within theoretical tolerance zones relative to a defined coordinate system.
          </p>
          <p>
            There are two tolerancing systems: <em>plus/minus</em> tolerancing (the older,
            dimension-based system) and <em>geometric tolerancing</em> (GD&T), which is
            backed by ASME Y14.5 and ISO-GPS standards. GD&T is more precise, machine-readable,
            and avoids the ambiguities of coordinate tolerancing.
          </p>
          <Callout color="blue">
            <strong>Key distinction:</strong> Size tolerances (+/-) control the limits of individual
            features in isolation. Geometric tolerances control <em>form, orientation, and location
            relationships</em> between features.
          </Callout>
        </Prose>

        {/* Two-column: plus/minus vs GD&T */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <CompareCard
            title="Plus/Minus Tolerancing"
            color="#94a3b8"
            pros={['Simple to apply', 'Familiar to machinists']}
            cons={['Square zones waste tolerance', 'Ambiguous for location', 'No datum reference defined']}
          />
          <CompareCard
            title="Geometric Tolerancing (GD&T)"
            color="#3b82f6"
            pros={['Cylindrical zones (57% more area)', 'Unambiguous datum reference', 'Bonus tolerance with MMC/LMC', 'Machine readable']}
            cons={['Requires training to read/write']}
          />
        </div>
      </Section>

      {/* ── Section 2: Symbol Explorer ── */}
      <Section id="symbols" title="The 14 Characteristic Symbols">
        <Prose>
          <p>
            GD&T uses <strong>14 characteristic symbols</strong> (per ASME Y14.5-2009; 12 in 2018
            after removing Concentricity and Symmetry) organized into five categories.
            Each symbol defines a specific type of tolerance zone.
          </p>
        </Prose>
        <SymbolExplorer />
      </Section>

      {/* ── Section 3: Feature Control Frame ── */}
      <Section id="fcf" title="The Feature Control Frame (FCF)">
        <Prose>
          <p>
            The <strong>Feature Control Frame</strong> is the "sentence" of GD&T. It packages all
            the geometric tolerance information into a series of compartments enclosed in a rectangle.
          </p>
          <p>
            Reading left to right: <em>geometric characteristic</em> → <em>tolerance zone shape &
            value</em> → <em>modifier</em> → <em>datum references</em> (up to 3).
          </p>
        </Prose>

        {/* FCF anatomy diagram */}
        <FCFAnatomy />

        <h3 className="text-sm font-bold text-slate-700 mt-6 mb-3">
          🎛 Interactive FCF Builder
        </h3>
        <p className="text-sm text-slate-500 mb-4">
          Build any Feature Control Frame below. Select a symbol, configure the tolerance, add
          datums — and watch the FCF render in real time with a plain-English interpretation.
        </p>
        <FCFBuilder />
      </Section>

      {/* ── Section 4: Tolerance Zone Shapes ── */}
      <Section id="zones" title="Geometric Tolerance Zone Shapes">
        <Prose>
          <p>
            The shape of the tolerance zone depends on the characteristic symbol and whether the
            diameter symbol (Ø) is present. The feature must lie <em>entirely within</em> this zone.
          </p>
        </Prose>
        <ToleranceZoneGallery />
      </Section>

      {/* ── Section 5: Fundamental Rules ── */}
      <Section id="rules" title="Fundamental Rules (ASME Y14.5)">
        <div className="space-y-3">
          {FUNDAMENTAL_RULES.map((rule, i) => (
            <div key={i} className="flex gap-3 bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-800 text-white
                              text-sm font-bold flex items-center justify-center">
                {i + 1}
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-700">{rule.title}</div>
                <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">{rule.body}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Section 6: Form Tolerance Visualizer ── */}
      <Section id="form-viz" title="Form Tolerances — Live Visualizer">
        <Prose>
          <p>
            Form tolerances control the shape of individual features without reference to any datum.
            Use the sliders below to see how flatness, straightness, and circularity tolerance zones work.
          </p>
        </Prose>
        <FormToleranceViz />
      </Section>

      {/* ── Workshop Exercises ── */}
      <Section id="exercises" title="Workshop Exercises">
        <ExerciseSet unit={1} />
      </Section>
    </div>
  )
}

/* ── Reusable components ── */

function UnitHeader({ number, title, color, summary, topics }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200">
      <div className="h-2" style={{ backgroundColor: color }} />
      <div className="bg-white p-6">
        <div className="flex flex-wrap items-start gap-4">
          <div className="flex-1">
            <div className="text-xs font-semibold mb-1" style={{ color }}>{number}</div>
            <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed">{summary}</p>
          </div>
          <div className="text-xs space-y-1.5">
            <div className="font-semibold text-slate-500 uppercase tracking-wide text-[10px] mb-2">
              Topics covered
            </div>
            {topics.map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0" />
                {t}
              </div>
            ))}
          </div>
        </div>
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
    <div className="prose prose-sm prose-slate max-w-none space-y-3 mb-4 text-slate-600 leading-relaxed">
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

function CompareCard({ title, color, pros, cons }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
        <div className="font-semibold text-sm text-slate-700">{title}</div>
      </div>
      <div className="space-y-1">
        {pros.map((p, i) => (
          <div key={i} className="flex items-start gap-2 text-xs text-green-700">
            <span className="mt-0.5">✓</span><span>{p}</span>
          </div>
        ))}
        {cons.map((c, i) => (
          <div key={i} className="flex items-start gap-2 text-xs text-red-600">
            <span className="mt-0.5">✗</span><span>{c}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Symbol Explorer ── */
function SymbolExplorer() {
  const [selected, setSelected] = useState(null)
  const sel = gdtSymbols.find(s => s.id === selected)

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {Object.values(CATEGORIES).map(cat => (
          <div key={cat.id}>
            <div className="text-xs font-bold uppercase tracking-wider mb-2"
              style={{ color: cat.color }}>
              {cat.label}
            </div>
            <div className="flex flex-wrap gap-2">
              {gdtSymbols.filter(s => s.category === cat.id).map(sym => (
                <button
                  key={sym.id}
                  onClick={() => setSelected(selected === sym.id ? null : sym.id)}
                  className={`flex flex-col items-center gap-1 px-3 py-3 rounded-xl border-2
                    transition-all min-w-[76px]
                    ${selected === sym.id
                      ? 'border-blue-500 bg-blue-50 shadow'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'}
                    ${sym.deprecated ? 'opacity-50' : ''}`}
                >
                  <GDTSymbolSVG id={sym.id} size={30}
                    color={selected === sym.id ? '#3b82f6' : '#475569'} />
                  <span className={`text-[10px] text-center leading-tight font-medium max-w-[68px]
                    ${selected === sym.id ? 'text-blue-700' : 'text-slate-500'}`}>
                    {sym.name.replace(' (Roundness)', '').replace('Profile of a ', 'Profile / ')}
                  </span>
                  {sym.deprecated && (
                    <span className="text-[8px] text-amber-500 font-bold">deprecated</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {sel && (
        <div className="bg-white rounded-xl border-2 border-blue-200 p-5 space-y-3">
          <div className="flex items-center gap-3">
            <GDTSymbolSVG id={sel.id} size={36} color="#3b82f6" />
            <div>
              <div className="font-bold text-slate-800">{sel.name}</div>
              <div className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: CATEGORIES[sel.category.toUpperCase()]?.color || '#64748b' }}>
                {sel.category}
              </div>
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{sel.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-slate-400 mb-1">Tolerance Zone</div>
              <div className="font-medium text-slate-700">{sel.toleranceZone}</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="text-slate-400 mb-1">Datum Required</div>
              <div className={`font-medium ${sel.datumRequired ? 'text-amber-600' : 'text-green-600'}`}>
                {sel.datumRequired ? 'Yes — datum reference frame needed' : 'No — pure form/profile control'}
              </div>
            </div>
          </div>
          {sel.notes && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
              <strong>Note: </strong>{sel.notes}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* ── FCF Anatomy Diagram ── */
function FCFAnatomy() {
  const W = 420, H = 120
  const compartments = [
    { x: 0,   w: 44,  label: 'Geometric\nCharacteristic', color: '#dbeafe', textColor: '#1d4ed8' },
    { x: 44,  w: 100, label: 'Tolerance\nValue & Zone', color: '#fef3c7', textColor: '#92400e' },
    { x: 144, w: 36,  label: 'Primary\nDatum', color: '#dcfce7', textColor: '#15803d' },
    { x: 180, w: 36,  label: 'Secondary\nDatum', color: '#f0fdf4', textColor: '#15803d' },
    { x: 216, w: 36,  label: 'Tertiary\nDatum', color: '#f0fdf4', textColor: '#15803d' },
  ]
  const totalW = 252

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="text-xs font-semibold text-slate-500 mb-3">FCF Structure</div>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`}>
        {/* FCF boxes */}
        {compartments.map((c, i) => (
          <g key={i}>
            <rect x={c.x + 0.75} y="10.75" width={c.w - 1.5} height={34 - 1.5}
              fill={c.color} stroke="#1e293b" strokeWidth="1.5" rx="1" />
            <text x={c.x + c.w / 2} y="32"
              textAnchor="middle" fontSize="11" fontFamily="monospace"
              fill={c.textColor} fontWeight="600">
              {i === 0 ? '⊕' : i === 1 ? 'Ø 0.5 Ⓜ' : i === 2 ? 'A' : i === 3 ? 'B' : 'C'}
            </text>
          </g>
        ))}

        {/* Arrow callouts */}
        {compartments.map((c, i) => {
          const mx = c.x + c.w / 2
          const lines = compartments[i].label.split('\n')
          return (
            <g key={i}>
              <line x1={mx} y1="45" x2={mx} y2="62" stroke="#94a3b8" strokeWidth="1" />
              <circle cx={mx} cy="63" r="2" fill="#94a3b8" />
              {lines.map((line, li) => (
                <text key={li} x={mx} y={72 + li * 12}
                  textAnchor="middle" fontSize="9" fill="#64748b">
                  {line}
                </text>
              ))}
            </g>
          )
        })}

        {/* Outer label */}
        <rect x="0" y="10" width={totalW} height="35"
          fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" rx="2" />
        <text x={totalW + 5} y="30" fontSize="9" fill="#94a3b8">Feature Control Frame</text>
      </svg>
    </div>
  )
}

/* ── Tolerance Zone Gallery ── */
function ToleranceZoneGallery() {
  const zones = [
    {
      name: 'Two Parallel Planes',
      symbols: ['flatness', 'parallelism', 'angularity', 'perpendicularity'],
      render: (size) => (
        <svg width={size} height={size} viewBox="0 0 60 60">
          <rect x="5" y="22" width="50" height="16" fill="#bfdbfe" fillOpacity="0.6" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 2" />
          <line x1="5" y1="22" x2="55" y2="22" stroke="#3b82f6" strokeWidth="2" />
          <line x1="5" y1="38" x2="55" y2="38" stroke="#3b82f6" strokeWidth="2" />
          <line x1="30" y1="10" x2="30" y2="50" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
        </svg>
      ),
    },
    {
      name: 'Cylinder (Ø zone)',
      symbols: ['position', 'straightness (axis)', 'perpendicularity (axis)'],
      render: (size) => (
        <svg width={size} height={size} viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="18" fill="#bfdbfe" fillOpacity="0.5" stroke="#3b82f6" strokeWidth="2" />
          <line x1="12" y1="30" x2="48" y2="30" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="30" y1="12" x2="30" y2="48" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="30" cy="30" r="2.5" fill="#1d4ed8" />
        </svg>
      ),
    },
    {
      name: 'Annular Zone',
      symbols: ['circularity', 'circular runout'],
      render: (size) => (
        <svg width={size} height={size} viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="22" fill="#bfdbfe" fillOpacity="0.4" stroke="#3b82f6" strokeWidth="1.5" />
          <circle cx="30" cy="30" r="14" fill="white" stroke="#3b82f6" strokeWidth="1.5" />
          <circle cx="30" cy="30" r="2" fill="#1e293b" />
        </svg>
      ),
    },
    {
      name: 'Two Coaxial Cylinders',
      symbols: ['cylindricity', 'total runout'],
      render: (size) => (
        <svg width={size} height={size} viewBox="0 0 60 60">
          <ellipse cx="30" cy="16" rx="20" ry="6" fill="#bfdbfe" fillOpacity="0.4" stroke="#3b82f6" strokeWidth="1.5" />
          <rect x="10" y="16" width="40" height="28" fill="#bfdbfe" fillOpacity="0.3" />
          <ellipse cx="30" cy="44" rx="20" ry="6" fill="#bfdbfe" fillOpacity="0.4" stroke="#3b82f6" strokeWidth="1.5" />
          <ellipse cx="30" cy="16" rx="12" ry="4" fill="white" stroke="#3b82f6" strokeWidth="1.2" />
          <ellipse cx="30" cy="44" rx="12" ry="4" fill="white" stroke="#3b82f6" strokeWidth="1.2" />
        </svg>
      ),
    },
    {
      name: 'Offset Surface Zone',
      symbols: ['profile of surface', 'profile of line'],
      render: (size) => (
        <svg width={size} height={size} viewBox="0 0 60 60">
          <path d="M 5 38 Q 20 18 35 30 Q 45 38 55 22" fill="none" stroke="#3b82f6" strokeWidth="2" />
          <path d="M 5 44 Q 20 24 35 36 Q 45 44 55 28" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 2" />
          <path d="M 5 32 Q 20 12 35 24 Q 45 32 55 16" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 2" />
        </svg>
      ),
    },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {zones.map((zone, i) => (
        <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center gap-2">
          {zone.render(80)}
          <div className="text-xs font-semibold text-slate-700 text-center">{zone.name}</div>
          <div className="text-[10px] text-slate-400 text-center leading-tight">
            {zone.symbols.join(' · ')}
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
                    <button
                      key={j}
                      disabled={isRevealed}
                      onClick={() => setAnswers(prev => ({ ...prev, [i]: opt }))}
                      className={`px-3 py-1.5 text-xs rounded-lg border font-medium transition-all
                        ${isRevealed && opt === ex.answer
                          ? 'bg-green-100 border-green-400 text-green-800'
                          : isRevealed && opt === userAnswer && !isCorrect
                          ? 'bg-red-100 border-red-400 text-red-800'
                          : userAnswer === opt
                          ? 'bg-blue-100 border-blue-400 text-blue-800'
                          : 'bg-white border-slate-300 text-slate-600 hover:border-slate-500'}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {!isRevealed && (
                  <button
                    onClick={() => setRevealed(prev => ({ ...prev, [i]: true }))}
                    className="text-xs text-blue-500 hover:text-blue-700 underline"
                  >
                    Reveal answer
                  </button>
                )}
                {isRevealed && (
                  <div className={`text-xs p-3 rounded-lg ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-slate-50 text-slate-600'}`}>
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

/* ── Static data ── */
const FUNDAMENTAL_RULES = [
  {
    title: 'Rule #1 — Envelope Principle (Limits of Size)',
    body: 'Where only a size tolerance is specified, each actual feature of size must conform to an envelope of perfect form at its Maximum Material Condition (MMC). No element of the surface shall extend beyond a boundary of perfect form at MMC.',
  },
  {
    title: 'Rule #2 — Modifier Default: RFS',
    body: 'For all applicable geometric tolerances, Regardless of Feature Size (RFS) is the default condition. MMC or LMC must be explicitly specified with their symbols (Ⓜ or Ⓛ).',
  },
  {
    title: 'Each Tolerance Applies to Full Extent of Feature',
    body: 'Unless otherwise specified, all geometric tolerances apply for the full extent (length, area, depth) of the feature.',
  },
  {
    title: 'Dimensions and Tolerances Apply in Free State',
    body: 'All dimensions and tolerances apply in the free state (unclamped) unless a restraint note is specified.',
  },
]

const EXERCISES = {
  1: [
    {
      question: 'Which GD&T characteristic symbol controls the flatness of a surface without requiring a datum?',
      options: ['Flatness ⏥', 'Parallelism ∥', 'Profile of a Surface ⌓', 'Perpendicularity ⊥'],
      answer: 'Flatness ⏥',
      explanation: 'Flatness is a form control applied to a single surface. It requires no datum — the surface simply must fit between two parallel planes.',
    },
    {
      question: 'In a Feature Control Frame, the symbol Ø before the tolerance value indicates:',
      options: ['The tolerance is a diameter', 'The feature is a hole', 'The modifier is MMC', 'The feature is measured radially'],
      answer: 'The tolerance is a diameter',
      explanation: 'The Ø symbol specifies that the tolerance zone is cylindrical (diameter zone), not just two parallel planes. This applies to axis controls like Position and Perpendicularity.',
    },
    {
      question: 'Which statement about Rule #1 (Envelope Principle) is correct?',
      options: [
        'A feature must have perfect form at its LMC size',
        'A feature must have perfect form at its MMC size',
        'Form tolerances are not required when Rule #1 applies',
        'Rule #1 controls the interrelationship between features',
      ],
      answer: 'A feature must have perfect form at its MMC size',
      explanation: 'Rule #1 states that where only a size tolerance is specified, the feature must fit within a perfect-form envelope at its MMC (Maximum Material Condition) size.',
    },
  ],
}
