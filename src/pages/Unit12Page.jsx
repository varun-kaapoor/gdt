import { useState } from 'react'

export default function Unit12Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">
      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2 bg-violet-500" />
        <div className="bg-white p-6">
          <div className="text-xs font-semibold text-violet-600 mb-1">Unit 12</div>
          <h1 className="text-2xl font-bold text-slate-800">Position Tolerances</h1>
          <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
            Composite position (PLTZF/FRTZF), two single-segment position, floating and fixed
            fastener formulas, projected tolerance zones, and the position boundary method.
          </p>
        </div>
      </div>

      <Section title="Composite vs. Two Single-Segment Position">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Both methods stack two FCF segments. The critical difference is what the lower
            segment controls:
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: 'Composite Position',
              badge: 'One symbol, two segments',
              upper: 'PLTZF — locates pattern to the full DRF (datums A, B, C)',
              lower: 'FRTZF — controls feature-to-feature spacing and orientation; zones may translate as a group but MUST remain oriented to any datums cited in the lower segment',
              note: 'Lower segment can only cite orientation datums, not location datums',
              color: 'blue',
            },
            {
              title: 'Two Single-Segment Position',
              badge: 'Two separate symbols',
              upper: 'First FCF — full location and orientation control to all cited datums',
              lower: 'Second FCF — independent location and orientation to its own set of datums; may cite different datums than the first FCF',
              note: 'Each segment is independent — lower segment CAN control location to different datums',
              color: 'purple',
            },
          ].map((item, i) => (
            <div key={i} className={`bg-white rounded-xl border border-${item.color}-200 p-4`}>
              <div className={`text-xs font-semibold text-${item.color}-600 mb-1`}>{item.badge}</div>
              <div className="font-bold text-sm text-slate-700 mb-3">{item.title}</div>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <span className="font-bold text-blue-600">Upper: </span>{item.upper}
                </div>
                <div className="p-2 bg-green-50 rounded-lg">
                  <span className="font-bold text-green-600">Lower: </span>{item.lower}
                </div>
                <div className={`p-2 bg-${item.color}-50 rounded-lg text-${item.color}-800 italic`}>
                  ⚠ {item.note}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="PLTZF and FRTZF Zone Behavior">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            Understanding how the tolerance zone frameworks move — and which constraints remain
            — is essential for reading composite position callouts correctly.
          </p>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
              <tr>
                <th className="px-3 py-2.5 text-left">Framework</th>
                <th className="px-3 py-2.5 text-left">May Translate?</th>
                <th className="px-3 py-2.5 text-left">May Rotate?</th>
                <th className="px-3 py-2.5 text-left">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'PLTZF (upper)', translate: 'No — fixed to DRF', rotate: 'No — fixed to DRF', controls: 'Location + orientation + form relative to all cited datums' },
                { name: 'FRTZF (lower, no datums)', translate: 'Yes — free', rotate: 'Yes — free', controls: 'Only feature-to-feature (size of pattern) and form' },
                { name: 'FRTZF (lower, 1 datum)', translate: 'Yes — free', rotate: 'No — held to cited datum', controls: 'Feature-to-feature spacing + orientation to datum; translation free' },
                { name: 'FRTZF (lower, 2 datums)', translate: 'Yes — free', rotate: 'No — held to both datums', controls: 'Spacing + orientation to both datums; translation free' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-semibold text-slate-700">{row.name}</td>
                  <td className="px-3 py-2.5 text-slate-500">{row.translate}</td>
                  <td className="px-3 py-2.5 text-slate-500">{row.rotate}</td>
                  <td className="px-3 py-2.5 text-slate-500">{row.controls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Floating Fastener Formula">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            When both mating parts have clearance holes (the fastener "floats"), the total
            position tolerance available is split between the two parts:
          </p>
        </div>
        <div className="bg-slate-900 text-green-400 font-mono text-sm p-4 rounded-xl leading-relaxed mb-4">
          T = H − F<br />
          <span className="text-slate-400">{`// T = position tolerance (each part gets T/2 if split equally)`}</span><br />
          <span className="text-slate-400">{`// H = MMC of the clearance hole`}</span><br />
          <span className="text-slate-400">{`// F = MMC of the fastener (screw diameter at MMC)`}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {[
            { label: 'Hole MMC (H)', desc: 'Smallest hole diameter — least material, tightest fit', color: '#3b82f6' },
            { label: 'Fastener MMC (F)', desc: 'Largest fastener OD — most material, tightest fit', color: '#f59e0b' },
            { label: 'Tolerance (T)', desc: 'Total position tol available = H − F; split equally between mating parts', color: '#22c55e' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl border p-3" style={{ borderColor: item.color + '60' }}>
              <div className="font-bold mb-1" style={{ color: item.color }}>{item.label}</div>
              <div className="text-slate-500">{item.desc}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Fixed Fastener Formula">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            When one part has a threaded hole or press-fit stud (fastener is "fixed" to one
            part), the full tolerance goes to the clearance hole in the mating part:
          </p>
        </div>
        <div className="bg-slate-900 text-green-400 font-mono text-sm p-4 rounded-xl leading-relaxed mb-4">
          T₁ + T₂ = H − F<br />
          <span className="text-slate-400">{`// T₁ = position tolerance of tapped/fixed hole`}</span><br />
          <span className="text-slate-400">{`// T₂ = position tolerance of clearance hole`}</span><br />
          <span className="text-slate-400">{`// Total available = H − F (same formula, split differently)`}</span>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
          <strong>Common split:</strong> Assign T₁ = 0 to the tapped hole (maximum precision) and
          give all T to the clearance hole. Or split evenly T₁ = T₂ = (H−F)/2. The formula
          only requires that T₁ + T₂ ≤ H − F.
        </div>
      </Section>

      <Section title="Interactive Fastener Calculator">
        <p className="text-sm text-slate-500 mb-4">
          Calculate position tolerances for floating and fixed fastener assemblies.
          Adjust sizes to see available tolerance distribute between parts.
        </p>
        <FastenerCalculator />
      </Section>

      <Section title="Projected Tolerance Zone">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            A <strong>projected tolerance zone</strong> extends the position zone above (or
            below) the feature, into the mating part's space. It is used for threaded holes,
            press-fit pins, and studs where the functional concern is the location of the
            protruding fastener, not the hole itself.
          </p>
        </div>
        <ProjectedZoneSVG />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          {[
            {
              title: 'When to use',
              items: [
                'Threaded holes where tapped depth is shallow relative to engaged length',
                'Press-fit pins or studs that extend above the part surface',
                'When mating part clearance hole is long — angle matters more than position at the root',
              ],
            },
            {
              title: 'Notation',
              items: [
                'Symbol: ⓟ (circle P) added after the tolerance value in the FCF',
                'Projection height: a value in a box below the FCF specifies minimum projection',
                'Example: ⊕ Ø0.5 Ⓜ A B C ⓟ 15 (project zone 15mm above surface)',
              ],
            },
          ].map((col, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="font-bold text-sm text-slate-700 mb-2">{col.title}</div>
              <ul className="text-xs text-slate-600 space-y-1.5">
                {col.items.map((item, j) => <li key={j}>• {item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Position Boundary Method">
        <div className="text-sm text-slate-600 space-y-3 leading-relaxed mb-4">
          <p>
            The <strong>position boundary method</strong> (per ASME Y14.5-2018) allows a
            single FCF to simultaneously control position, orientation, and form of a feature
            of size using an inner or outer boundary rather than a cylindrical tolerance zone.
          </p>
          <p>
            The <strong>Inner Boundary (IB)</strong> for a hole = MMC − position tolerance.
            The <strong>Outer Boundary (OB)</strong> for a pin = MMC + position tolerance.
            No part of the feature may violate this boundary.
          </p>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
              <tr>
                <th className="px-3 py-2.5 text-left">Feature</th>
                <th className="px-3 py-2.5 text-left">Method</th>
                <th className="px-3 py-2.5 text-left">Boundary</th>
                <th className="px-3 py-2.5 text-left">Formula</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { feature: 'Hole (internal)', method: 'IB (Inner Boundary)', boundary: 'Mating envelope must not violate', formula: 'IB = MMC − position tol' },
                { feature: 'Pin/boss (external)', method: 'OB (Outer Boundary)', boundary: 'Feature must not violate', formula: 'OB = MMC + position tol' },
                { feature: 'Hole with LMC modifier', method: 'OB (Outer Boundary)', boundary: 'Must not exceed outer boundary', formula: 'OB = LMC + position tol' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-medium text-slate-700">{row.feature}</td>
                  <td className="px-3 py-2.5 text-slate-500">{row.method}</td>
                  <td className="px-3 py-2.5 text-slate-500">{row.boundary}</td>
                  <td className="px-3 py-2.5 font-mono text-violet-700">{row.formula}</td>
                </tr>
              ))}
            </tbody>
          </table>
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

function ProjectedZoneSVG() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="text-xs font-semibold text-slate-500 mb-3">Projected Tolerance Zone — Threaded Hole</div>
      <svg viewBox="0 0 280 200" className="w-full h-44">
        {/* Part body */}
        <rect x="40" y="100" width="200" height="60" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1.5" />
        <text x="140" y="138" textAnchor="middle" fontSize="9" fill="#1d4ed8">Part with threaded hole</text>

        {/* Threaded hole */}
        <rect x="115" y="100" width="30" height="60" fill="white" stroke="#93c5fd" strokeWidth="1" />
        {[110,115,120,125,130,135,140,145,150].map((y, i) => (
          <line key={i} x1="115" y1={y} x2="120" y2={y + 3} stroke="#93c5fd" strokeWidth="0.8" />
        ))}
        {[110,115,120,125,130,135,140,145,150].map((y, i) => (
          <line key={i} x1="145" y1={y} x2="140" y2={y + 3} stroke="#93c5fd" strokeWidth="0.8" />
        ))}

        {/* Projected zone ABOVE part */}
        <rect x="118" y="20" width="24" height="80" fill="#fde68a" fillOpacity="0.6" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 3" />
        <text x="150" y="60" fontSize="8" fill="#b45309">Projected</text>
        <text x="150" y="70" fontSize="8" fill="#b45309">zone</text>
        <text x="150" y="80" fontSize="8" fill="#b45309">(above part)</text>

        {/* Mating part outline */}
        <rect x="40" y="20" width="200" height="60" fill="#f0fdf4" stroke="#86efac" strokeWidth="1" strokeDasharray="4 3" />
        <text x="140" y="42" textAnchor="middle" fontSize="9" fill="#15803d">Mating part</text>

        {/* Dimension arrow for projection height */}
        <line x1="155" y1="20" x2="155" y2="100" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arrow)" />
        <text x="165" y="56" fontSize="8" fill="#f59e0b">15mm</text>
        <text x="165" y="66" fontSize="8" fill="#f59e0b">projected</text>

        {/* Surface line */}
        <line x1="40" y1="100" x2="240" y2="100" stroke="#1d4ed8" strokeWidth="2" />
        <text x="245" y="104" fontSize="9" fill="#475569">Surface</text>

        {/* Axis of hole */}
        <line x1="130" y1="15" x2="130" y2="165" stroke="#ef4444" strokeWidth="1" strokeDasharray="3 2" />
      </svg>
    </div>
  )
}

function FastenerCalculator() {
  const [mode, setMode] = useState('floating')
  const [holeMmc, setHoleMmc] = useState(6.4)
  const [fastenerMmc, setFastenerMmc] = useState(6.0)
  const [t1Frac, setT1Frac] = useState(0.5) // fraction of total going to part 1

  const total = Math.max(0, holeMmc - fastenerMmc)
  const t1 = mode === 'floating' ? total / 2 : +(t1Frac * total).toFixed(4)
  const t2 = mode === 'floating' ? total / 2 : +(total - t1).toFixed(4)

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
      {/* Mode toggle */}
      <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
        {['floating', 'fixed'].map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`flex-1 text-xs font-semibold py-1.5 rounded-md capitalize transition-all
              ${mode === m ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            {m === 'floating' ? 'Floating Fastener' : 'Fixed Fastener'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Hole MMC (H) mm</label>
            <input type="range" min={4} max={12} step={0.05} value={holeMmc}
              onChange={e => setHoleMmc(+e.target.value)} className="w-full" />
            <div className="text-xs font-mono text-blue-600 font-bold">{holeMmc.toFixed(2)} mm</div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Fastener MMC (F) mm</label>
            <input type="range" min={3} max={11} step={0.05} value={fastenerMmc}
              onChange={e => setFastenerMmc(+e.target.value)} className="w-full" />
            <div className="text-xs font-mono text-amber-600 font-bold">{fastenerMmc.toFixed(2)} mm</div>
          </div>
          {mode === 'fixed' && (
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">
                Split — Part 1 gets {Math.round(t1Frac * 100)}% of tolerance
              </label>
              <input type="range" min={0} max={1} step={0.05} value={t1Frac}
                onChange={e => setT1Frac(+e.target.value)} className="w-full" />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="bg-slate-50 rounded-xl p-3 space-y-2 text-sm">
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">H − F (total available)</span>
              <span className="font-mono font-bold text-slate-700">Ø{total.toFixed(3)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Part 1 tolerance (T₁)</span>
              <span className="font-mono font-bold text-blue-600">Ø{t1.toFixed(3)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200">
              <span className="text-slate-500">Part 2 tolerance (T₂)</span>
              <span className="font-mono font-bold text-violet-600">Ø{t2.toFixed(3)}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">T₁ + T₂</span>
              <span className={`font-mono font-bold ${Math.abs(t1 + t2 - total) < 0.001 ? 'text-green-600' : 'text-red-600'}`}>
                Ø{(t1 + t2).toFixed(3)} {Math.abs(t1 + t2 - total) < 0.001 ? '✓' : '✗'}
              </span>
            </div>
          </div>

          {total <= 0 && (
            <div className="rounded-xl p-3 text-center font-bold text-sm bg-red-100 text-red-700">
              ✗ H must be larger than F
            </div>
          )}
          {total > 0 && (
            <div className="rounded-xl p-3 text-center font-bold text-sm bg-green-100 text-green-700">
              ✓ Valid — tolerance distributed
            </div>
          )}
          <div className="text-xs text-slate-400 leading-relaxed">
            {mode === 'floating'
              ? 'Formula: T = H − F, each part gets T/2 for equal split'
              : 'Formula: T₁ + T₂ = H − F, split as needed'}
          </div>
        </div>
      </div>

      {/* Visual bars */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-slate-500">Tolerance Zone Comparison</div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-16 text-slate-500 text-right">Part 1</div>
          <div className="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden">
            <div className="h-full bg-blue-400 rounded-full transition-all"
              style={{ width: `${total > 0 ? (t1 / Math.max(holeMmc * 0.5, 0.1)) * 100 : 0}%` }} />
          </div>
          <div className="w-16 font-mono text-blue-600">Ø{t1.toFixed(3)}</div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-16 text-slate-500 text-right">Part 2</div>
          <div className="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden">
            <div className="h-full bg-violet-400 rounded-full transition-all"
              style={{ width: `${total > 0 ? (t2 / Math.max(holeMmc * 0.5, 0.1)) * 100 : 0}%` }} />
          </div>
          <div className="w-16 font-mono text-violet-600">Ø{t2.toFixed(3)}</div>
        </div>
      </div>
    </div>
  )
}

function ExerciseSet() {
  const exercises = [
    {
      question: 'In composite position, what is the key difference between the PLTZF and FRTZF?',
      options: [
        'PLTZF uses a larger tolerance; FRTZF uses a smaller one',
        'PLTZF locates the pattern to the full DRF; FRTZF controls spacing/orientation but may translate freely',
        'PLTZF applies to circular features; FRTZF applies to slots',
        'They are equivalent — composite position just repeats the same control twice',
      ],
      answer: 'PLTZF locates the pattern to the full DRF; FRTZF controls spacing/orientation but may translate freely',
      explanation: 'The PLTZF (Pattern Locating Tolerance Zone Framework) is the upper segment — it fixes the pattern in all cited datums. The FRTZF (Feature Relating Tolerance Zone Framework) is the lower segment — its zones may shift as a group (translate) but must remain oriented to any datums cited in that lower segment.',
    },
    {
      question: 'Using the floating fastener formula with hole MMC = 6.5mm and fastener MMC = 6.0mm, what is each part\'s position tolerance if split equally?',
      options: [
        'Ø0.25mm each',
        'Ø0.50mm each',
        'Ø0.10mm each',
        'Ø1.00mm each',
      ],
      answer: 'Ø0.25mm each',
      explanation: 'T = H − F = 6.5 − 6.0 = 0.5mm total. Split equally: each part gets Ø0.25mm. This ensures that even at worst-case (both holes at MMC and both at maximum position deviation), the fastener will still pass through both holes.',
    },
    {
      question: 'When should you use a projected tolerance zone instead of a standard position zone?',
      options: [
        'When the feature is a clearance hole in a thin plate',
        'When the hole is deeper than its diameter',
        'When the feature is a threaded hole or press-fit pin that engages a long fastener in the mating part',
        'When the tolerance is larger than 1mm',
      ],
      answer: 'When the feature is a threaded hole or press-fit pin that engages a long fastener in the mating part',
      explanation: 'A projected tolerance zone moves the control zone above the surface into the mating part\'s space, controlling where the protruding fastener will actually be. For threaded holes or pins, a slight angular error in the hole causes increasing positional error as the fastener extends upward — the projected zone catches this.',
    },
    {
      question: 'In two single-segment position (two separate FCF symbols), how does the lower segment differ from composite position?',
      options: [
        'The lower segment is always smaller than in composite position',
        'The lower segment may independently reference location datums — it is not restricted to orientation datums only',
        'The lower segment cannot reference any datums',
        'There is no practical difference',
      ],
      answer: 'The lower segment may independently reference location datums — it is not restricted to orientation datums only',
      explanation: 'In composite position, the lower segment (FRTZF) can only cite orientation datums because the zones must be free to translate. In two single-segment position, the second FCF is independent and can cite full location datums — it controls location to its own DRF independently of the first FCF.',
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
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-violet-500 text-white text-xs font-bold flex items-center justify-center">{i + 1}</div>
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
                {!isRevealed && <button onClick={() => setRevealed(p => ({ ...p, [i]: true }))} className="text-xs text-violet-500 hover:underline">Reveal answer</button>}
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
