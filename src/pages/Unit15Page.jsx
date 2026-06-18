import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const DRAWING_PDF = '/drawings/806-61195-02.pdf'

// ─── Drawing Reference (inline cropped screenshot) ────────────────────────────
function DrawingRef({ imgSrc, label, hint, page }) {
  return (
    <div className="rounded-xl border border-blue-100 overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-blue-50 border-b border-blue-100">
        <div className="flex items-center gap-2">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <span className="text-xs font-semibold text-blue-700">{label}</span>
        </div>
        {hint && <span className="text-xs text-blue-400 hidden sm:block italic">{hint}</span>}
      </div>
      <div className="bg-white p-1.5">
        <img src={imgSrc} alt={label} className="w-full rounded border border-slate-100 block" />
        <a
          href={`${DRAWING_PDF}#page=${page}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 mt-1.5 px-1 text-xs text-blue-500 hover:text-blue-700"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          Open full drawing in new tab
        </a>
      </div>
    </div>
  )
}

// ─── Unit Link pill ──────────────────────────────────────────────────────────
function UnitLink({ to, label, color }) {
  return (
    <NavLink
      to={to}
      className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full text-white hover:opacity-80 transition-opacity"
      style={{ backgroundColor: color }}
    >
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
      {label}
    </NavLink>
  )
}

// ─── FCF mockup ──────────────────────────────────────────────────────────────
function FCFMockup({ symbol, tolerance, datums = [], modifier = null, second = null }) {
  const cellH = 28
  const cellW = 36
  const symW = 44
  return (
    <svg width="auto" height={cellH + 2} viewBox={`0 0 ${symW + cellW * (1 + datums.length + (second ? 1 : 0)) + (modifier ? cellW * 0.7 : 0) + 4} ${cellH + 2}`}
      className="inline-block align-middle">
      {/* symbol cell */}
      <rect x="1" y="1" width={symW} height={cellH} fill="white" stroke="#374151" strokeWidth="1.5" />
      <text x={symW / 2} y={cellH / 2 + 5} textAnchor="middle" fontSize="14" fontFamily="serif">{symbol}</text>
      {/* tolerance cell */}
      <rect x={symW + 1} y="1" width={cellW} height={cellH} fill="white" stroke="#374151" strokeWidth="1.5" />
      <text x={symW + 1 + cellW / 2} y={cellH / 2 + 5} textAnchor="middle" fontSize="10" fontFamily="monospace">{tolerance}</text>
      {/* modifier */}
      {modifier && (
        <>
          <rect x={symW + cellW + 1} y="1" width={cellW * 0.7} height={cellH} fill="white" stroke="#374151" strokeWidth="1.5" />
          <text x={symW + cellW + 1 + cellW * 0.35} y={cellH / 2 + 5} textAnchor="middle" fontSize="11" fontFamily="sans-serif">{modifier}</text>
        </>
      )}
      {/* second row for composite */}
      {second && (
        <>
          <rect x={symW + cellW + (modifier ? cellW * 0.7 : 0) + 1} y="1" width={cellW} height={cellH} fill="white" stroke="#374151" strokeWidth="1.5" />
          <text x={symW + cellW + (modifier ? cellW * 0.7 : 0) + 1 + cellW / 2} y={cellH / 2 + 5} textAnchor="middle" fontSize="10" fontFamily="monospace">{second}</text>
        </>
      )}
      {/* datum cells */}
      {datums.map((d, i) => {
        const xOff = symW + cellW + (modifier ? cellW * 0.7 : 0) + (second ? cellW : 0) + i * cellW + 1
        return (
          <g key={i}>
            <rect x={xOff} y="1" width={cellW} height={cellH} fill="#fef3c7" stroke="#374151" strokeWidth="1.5" />
            <text x={xOff + cellW / 2} y={cellH / 2 + 5} textAnchor="middle" fontSize="12" fontWeight="bold" fontFamily="sans-serif">{d}</text>
          </g>
        )
      })}
    </svg>
  )
}

// ─── Annotation row ──────────────────────────────────────────────────────────
function AnnotationRow({ label, fcf, note, unitLinks }) {
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">{label}</span>
        <div className="flex flex-wrap gap-1.5">{unitLinks}</div>
      </div>
      <div className="px-4 py-3 space-y-2">
        {fcf && <div className="overflow-x-auto">{fcf}</div>}
        <p className="text-xs text-slate-600 leading-relaxed">{note}</p>
      </div>
    </div>
  )
}

// ─── Section wrapper ─────────────────────────────────────────────────────────
function Section({ title, accent = '#e2e8f0', children }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-5 w-1 rounded-full" style={{ backgroundColor: accent }} />
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
      </div>
      {children}
    </section>
  )
}

// ─── Callout ─────────────────────────────────────────────────────────────────
function Callout({ color = 'blue', children }) {
  const map = {
    blue:   'bg-blue-50 border-blue-200 text-blue-900',
    amber:  'bg-amber-50 border-amber-200 text-amber-900',
    green:  'bg-green-50 border-green-200 text-green-900',
    red:    'bg-red-50 border-red-200 text-red-900',
    slate:  'bg-slate-50 border-slate-200 text-slate-700',
  }
  return (
    <div className={`border rounded-xl px-4 py-3 text-sm leading-relaxed ${map[color] || map.blue}`}>
      {children}
    </div>
  )
}

// ─── Summary table row ───────────────────────────────────────────────────────
function SummaryRow({ concept, location, why, unitLinks }) {
  return (
    <tr className="border-b border-slate-100 last:border-0">
      <td className="py-2.5 pr-3 text-sm font-semibold text-slate-700 whitespace-nowrap">{concept}</td>
      <td className="py-2.5 pr-3 text-xs text-slate-500 font-mono">{location}</td>
      <td className="py-2.5 pr-3 text-xs text-slate-600 leading-relaxed">{why}</td>
      <td className="py-2.5">
        <div className="flex flex-wrap gap-1">{unitLinks}</div>
      </td>
    </tr>
  )
}

// ─── Main page ───────────────────────────────────────────────────────────────
export default function Unit15Page() {
  const [activeSection, setActiveSection] = useState(0)

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 space-y-12">

      {/* ── Header ── */}
      <div className="rounded-2xl overflow-hidden border border-slate-200">
        <div className="h-2" style={{ background: 'linear-gradient(90deg, #1e293b 0%, #3b82f6 50%, #f59e0b 100%)' }} />
        <div className="bg-white p-6">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">Real Case · Apple Watch Ultra Housing</div>
              <h1 className="text-2xl font-bold text-slate-800">806-61195-02 Drawing Walkthrough</h1>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed max-w-2xl">
                A production Apple Watch Ultra titanium housing drawing — 19 sheets, D-size. Every GD&T
                concept you've learned in Units 1–14 appears here in a functional context. This chapter
                walks through the most instructive callouts, explaining <em>why</em> each control was
                chosen and linking back to the theory.
              </p>
            </div>
            <div className="bg-slate-900 rounded-xl px-4 py-3 text-xs font-mono text-slate-300 flex-shrink-0 space-y-1">
              <div><span className="text-slate-500">DWG </span>806-61195-02 Rev B</div>
              <div><span className="text-slate-500">PART </span>HSG, GEO, NB, N230</div>
              <div><span className="text-slate-500">STD </span>ASME Y14.5-2009 / 2018</div>
              <div><span className="text-slate-500">UNITS </span>Millimeters</div>
              <div><span className="text-slate-500">SHEETS </span>19</div>
            </div>
          </div>

          {/* Sheet overview pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { s: 'Sheet 1', t: 'Major Datums', c: '#f59e0b' },
              { s: 'Sheet 2–3', t: 'Measurement Points', c: '#6366f1' },
              { s: 'Sheet 4', t: 'FC Opening Profile', c: '#10b981' },
              { s: 'Sheet 5', t: 'Turret Spline', c: '#3b82f6' },
              { s: 'Sheet 6', t: 'Split Details', c: '#ef4444' },
              { s: 'Sheet 7', t: 'Btn, Spkr, Crown', c: '#8b5cf6' },
              { s: 'Sheet 8', t: 'West Side', c: '#06b6d4' },
              { s: 'Sheet 9', t: 'Crown & Btn External', c: '#f97316' },
              { s: 'Sheet 10', t: 'Crown & Btn Internal', c: '#059669' },
            ].map(({ s, t, c }) => (
              <span key={s} className="text-xs px-2.5 py-1 rounded-full font-medium text-white"
                style={{ backgroundColor: c }}>
                {s} — {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Section 1: Datum Reference Frame ── */}
      <Section title="1 · Datum Reference Frame Setup" accent="#f59e0b">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 items-start">
          <div className="space-y-3">
            <Callout color="amber">
              <strong>Sheet 1 — Major Datums.</strong> Note 2 explicitly states the datum hierarchy:
              "Datum reference frames rank as <strong>Datum A primary, B secondary and C tertiary</strong>.
              Feature control frames may re-order datums per the feature's datum dependence."
            </Callout>
            <div className="text-sm text-slate-600 space-y-3 leading-relaxed">
              <p>
                The DRF for this housing is deliberately designed around <em>functional mating interfaces</em>,
                not the most convenient machining surfaces. Here is what each datum represents functionally:
              </p>
            </div>
          </div>
          <DrawingRef imgSrc="/drawings/sections/s1_drf-01.jpg" page={1} label="Sheet 1 — Major Datums" hint="Datum A/B/C hierarchy, Notes 1–6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              letter: 'A', color: '#f59e0b',
              feature: 'Bottom seating plane',
              dof: 'Constrains Z translation + X&Y rotation (3 DOF)',
              why: 'The back case sits flush on the user\'s wrist — this is the primary functional reference.',
            },
            {
              letter: 'B', color: '#3b82f6',
              feature: 'Centerplane (avg. of pts B1–B4)',
              dof: 'Constrains Y translation + Z rotation (2 DOF)',
              why: 'Not a physical surface — a mathematical average plane through 4 measured points on the housing width. Handles non-flat sides.',
            },
            {
              letter: 'C', color: '#10b981',
              feature: 'Centerplane (avg. of pts C1–C4)',
              dof: 'Constrains X translation (1 DOF)',
              why: 'Orthogonal centerplane in the perpendicular direction. With B, establishes the complete positional origin.',
            },
          ].map(({ letter, color, feature, dof, why }) => (
            <div key={letter} className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-3 py-2 text-white text-sm font-bold flex items-center gap-2"
                style={{ backgroundColor: color }}>
                <span className="w-6 h-6 bg-white/20 rounded flex items-center justify-center text-white font-bold">{letter}</span>
                Datum {letter}
              </div>
              <div className="px-3 py-3 space-y-1.5">
                <div className="text-xs font-semibold text-slate-700">{feature}</div>
                <div className="text-xs text-slate-500 font-mono">{dof}</div>
                <div className="text-xs text-slate-600 leading-relaxed">{why}</div>
              </div>
            </div>
          ))}
        </div>

        <Callout color="blue">
          <strong>Real-world insight:</strong> Datums B and C are defined as <em>average planes through
          equally spaced measurement points</em> — not single surfaces. This is the
          {' '}<strong>advanced datum concept</strong> from Unit 10 (datum center planes, multiple measurement
          points). Apple uses this because the titanium housing sides are curved and continuous, so a
          single-contact datum simulator would be unstable.
        </Callout>

        <div className="flex flex-wrap gap-2 pt-1">
          <UnitLink to="/unit-4" label="Unit 4 — DRF & DOF" color="#f59e0b" />
          <UnitLink to="/unit-10" label="Unit 10 — Advanced Datum Concepts" color="#f43f5e" />
        </div>
      </Section>

      {/* ── Section 2: Profile of a Surface ── */}
      <Section title="2 · Profile of a Surface — Crystal Opening (FC Opening)" accent="#10b981">
        <div className="text-sm text-slate-600 leading-relaxed">
          The front crystal opening (FC Opening) is the most dimensionally critical feature of the entire
          housing. The sapphire crystal must fit into it with controlled clearance — too tight and
          assembly fails, too loose and the sealing gasket cannot prevent water ingress.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 items-start">
          <div className="space-y-3">
            <AnnotationRow
              label="FC Opening — Profile of a Surface (Sheet 5)"
              fcf={
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <FCFMockup symbol="⌭" tolerance="0.060" second="0.020" datums={['A']} />
                    <span className="text-xs text-slate-400">with flag note 27</span>
                  </div>
                  <div className="text-xs font-mono text-slate-500">
                    Profile tolerance: 0.020 towards more material · 0.040 towards less material
                  </div>
                </div>
              }
              note="The total profile tolerance band is 0.060 mm, but it is NOT centered on the true profile.
                It is placed 0.020 mm inward (towards more material) and 0.040 mm outward (towards less
                material). This is an ASME Y14.5 unequal bilateral profile tolerance. The asymmetry is
                functional: tighter towards more material (crystal must not be obstructed) vs. more
                relaxed towards less material (extra space is acceptable)."
              unitLinks={[
                <UnitLink key="u11" to="/unit-11" label="Unit 11 — Profile" color="#f97316" />,
              ]}
            />

            <AnnotationRow
              label="Profile Measurement Scheme — 8 Locations, 3 Points Each (Sheet 4)"
              note="Sheet 4 defines 8 inspection locations around the FC opening at 45° intervals. At each
                location, three measurement points are taken: one on-nominal (D1), one offset towards
                more material (D1M), and one towards less material (D1P). This direct links to the
                unequal bilateral profile tolerance — the M and P suffixes correspond to the 'towards
                more' and 'towards plus' directions on the tolerance band."
              unitLinks={[
                <UnitLink key="u11" to="/unit-11" label="Unit 11 — Profile" color="#f97316" />,
              ]}
            />
          </div>
          <DrawingRef imgSrc="/drawings/sections/s2_profile-05.jpg" page={5} label="Sheet 5 — FC Opening Profile" hint="Unequal bilateral profile callout on crystal opening" />
        </div>

        <div className="bg-slate-900 rounded-xl p-4 text-xs font-mono text-slate-300 space-y-2">
          <div className="text-slate-400 text-xs uppercase tracking-wide mb-2">Profile tolerance zone — FC opening</div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="w-32 h-3 bg-slate-600 rounded relative">
                <div className="absolute left-0 top-0 h-full w-8 bg-green-600 rounded-l" title="0.020 towards material" />
                <div className="absolute right-0 top-0 h-full w-16 bg-blue-600 rounded-r" title="0.040 away from material" />
                <div className="absolute left-8 top-0 h-full w-px bg-white" />
              </div>
              <div className="flex justify-between text-slate-500 mt-1">
                <span>←0.020→</span>
                <span>←0.040→</span>
              </div>
              <div className="text-slate-400 mt-1">Total = 0.060</div>
            </div>
            <div className="text-slate-400 space-y-1">
              <div><span className="text-green-400">■</span> 0.020 into material (tight — crystal clearance)</div>
              <div><span className="text-blue-400">■</span> 0.040 out of material (relaxed — extra space OK)</div>
            </div>
          </div>
        </div>

        <Callout color="green">
          <strong>Why unequal profile?</strong> A symmetric profile (±0.030) would waste tolerance.
          The functional constraint is <em>one-directional</em>: the crystal cannot be obstructed by
          material growing into the opening, but a slightly larger opening is functionally tolerable
          as long as the gasket still seals. Unequal profile captures exactly this asymmetric
          functional need — a concept introduced in ASME Y14.5-2009 and refined in 2018.
        </Callout>

        <div className="flex flex-wrap gap-2 pt-1">
          <UnitLink to="/unit-11" label="Unit 11 — Profile Tolerances" color="#f97316" />
          <UnitLink to="/unit-3" label="Unit 3 — How the Geometric Tolerancing System Works" color="#10b981" />
        </div>
      </Section>

      {/* ── Section 3: Flatness ── */}
      <Section title="3 · Flatness on Waterproof Sealing Surfaces" accent="#ef4444">
        <div className="text-sm text-slate-600 leading-relaxed">
          The Apple Watch Ultra is rated to 100 m water resistance (ISO 22810:2010). Every sealing
          interface on the housing must be flat enough to compress a gasket uniformly. Multiple flatness
          callouts appear across the drawing — each targeting a different sealing zone.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 items-start">
          <div className="space-y-3">
            <AnnotationRow
              label="FC Opening Ledge — Flatness (Sheet 5)"
              fcf={
                <div className="flex items-center gap-2 flex-wrap">
                  <FCFMockup symbol="⌭" tolerance="0.160" datums={['A', 'B', 'C']} />
                  <span className="text-xs text-slate-400">and</span>
                  <FCFMockup symbol="⌭" tolerance="0.120" />
                </div>
              }
              note="Two flatness FCFs appear on the FC opening ledge: one referenced to A|B|C (controls
                flatness relative to the entire housing DRF) and a second with no datum (pure form
                control — the surface itself must be flat to 0.120 regardless of where it sits in space).
                The tighter 0.120 controls the physical compression surface for the gasket."
              unitLinks={[
                <UnitLink key="u11" to="/unit-11" label="Unit 11 — Flatness" color="#f97316" />,
              ]}
            />

            <AnnotationRow
              label="Split Line — Flatness (Sheet 6)"
              fcf={<FCFMockup symbol="⌭" tolerance="0.060" datums={['A']} />}
              note="The plastic-to-metal split line must be flat to 0.060 mm referenced to Datum A.
                This ensures the split surfaces are coplanar with the watch back — if the split line
                is bowed or twisted, the cosmetic appearance gap will be uneven around the perimeter."
              unitLinks={[
                <UnitLink key="u11" to="/unit-11" label="Unit 11 — Flatness" color="#f97316" />,
              ]}
            />

            <AnnotationRow
              label="Speaker Sealing Surface (Sheet 8)"
              fcf={
                <div className="flex items-center gap-2 flex-wrap">
                  <FCFMockup symbol="⊕" tolerance="Ø0.200" datums={['A', 'B', 'C']} />
                  <span className="text-xs text-slate-400">+</span>
                  <FCFMockup symbol="⌭" tolerance="0.080" />
                </div>
              }
              note="The speaker sealing surface uses BOTH a position tolerance (Ø0.200 to locate it
                relative to the full housing DRF) AND a flatness refinement (0.080 to control the
                surface form for gasket sealing). This is the GD&T hierarchy in action: location is
                controlled loosely, form is controlled tightly — because the gasket can accommodate
                positional shift but not surface waviness."
              unitLinks={[
                <UnitLink key="u12" to="/unit-12" label="Unit 12 — Position" color="#7c3aed" />,
                <UnitLink key="u11" to="/unit-11" label="Unit 11 — Form" color="#f97316" />,
              ]}
            />
          </div>
          <DrawingRef imgSrc="/drawings/sections/s3_flatness-05.jpg" page={5} label="Sheet 5 — Sealing Surfaces" hint="Flatness callouts on FC opening ledge and split line" />
        </div>

        <Callout color="red">
          <strong>Design insight:</strong> Apple uses flatness (not profile) for these surfaces because
          the orientation and location are already handled by the housing's larger features. Flatness is
          the pure form control — it only asks "is this surface flat?" without caring where in space it
          sits. Using profile would add unnecessary datum dependencies to a simple sealing face.
        </Callout>

        <div className="flex flex-wrap gap-2 pt-1">
          <UnitLink to="/unit-11" label="Unit 11 — Form Tolerances & Profile" color="#f97316" />
        </div>
      </Section>

      {/* ── Section 4: Position + Perpendicularity ── */}
      <Section title="4 · Position + Perpendicularity Hierarchy — Speaker Holes" accent="#8b5cf6">
        <div className="text-sm text-slate-600 leading-relaxed">
          Sheet 7 shows the speaker grille: <strong>10× Ø1.250 +0.100 mm holes</strong> in a specific
          pattern (Detail AU). These holes have two separate geometric controls that demonstrate the
          GD&T tolerance hierarchy.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 items-start">
          <div className="space-y-3">
            <AnnotationRow
              label="Speaker Holes — Position (Sheet 7, Detail AU)"
              fcf={<FCFMockup symbol="⊕" tolerance="Ø0.100" datums={['A', 'B', 'C']} />}
              note="Ø0.100 cylindrical tolerance zone locates each hole's axis relative to the full
                housing DRF (A|B|C). All 10 holes share this same FCF — they are a simultaneous
                requirement. The position zone controls where the hole is in X and Y relative to
                the watch face center. Mislocated holes create visible pattern asymmetry."
              unitLinks={[
                <UnitLink key="u12" to="/unit-12" label="Unit 12 — Position" color="#7c3aed" />,
                <UnitLink key="u8" to="/unit-8" label="Unit 8 — Simultaneous Requirement" color="#6366f1" />,
              ]}
            />

            <AnnotationRow
              label="Speaker Holes — Perpendicularity Refinement (Sheet 7, Detail AU)"
              fcf={<FCFMockup symbol="⊡" tolerance="0.030" />}
              note="A 0.030 mm perpendicularity tolerance refines the axis orientation of each hole
                independently. Note: no datum reference — perpendicularity here is implied from the
                hole's own best-fit axis to the seating surface. The perpendicularity zone (0.030) is
                SMALLER than the position zone (Ø0.100) — it refines the tilt of the hole within
                the position zone. A tilted hole breaks the acoustic seal and causes audio leakage."
              unitLinks={[
                <UnitLink key="u6" to="/unit-6" label="Unit 6 — Orientation Tolerances" color="#06b6d4" />,
                <UnitLink key="u1" to="/unit-1" label="Unit 1 — GD&T Hierarchy" color="#3b82f6" />,
              ]}
            />
          </div>
          <DrawingRef imgSrc="/drawings/sections/s4_speaker-07.jpg" page={7} label="Sheet 7 — Speaker Holes (Detail AU)" hint="10× Ø1.250 holes with position + perpendicularity refinement" />
        </div>

        {/* Hierarchy diagram */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">GD&T Hierarchy — Speaker Holes</div>
          <div className="space-y-2">
            {[
              { level: 'SIZE', desc: 'Ø1.250 +0.100', note: 'Controls limits of hole size (Rule #1)', color: '#3b82f6', w: '100%' },
              { level: 'LOCATION', desc: 'Position Ø0.100 | A B C', note: 'Controls where hole axis is in space', color: '#8b5cf6', w: '80%' },
              { level: 'ORIENTATION', desc: 'Perpendicularity 0.030', note: 'Refines axis tilt — must be inside position zone', color: '#06b6d4', w: '40%' },
            ].map(({ level, desc, note, color, w }) => (
              <div key={level} className="flex items-center gap-3">
                <div className="w-24 text-xs font-semibold text-right" style={{ color }}>{level}</div>
                <div className="flex-1 bg-white border rounded-lg px-3 py-2 flex items-center justify-between" style={{ borderColor: color + '44' }}>
                  <span className="text-xs font-mono font-semibold text-slate-700">{desc}</span>
                  <span className="text-xs text-slate-400 ml-3 hidden sm:block">{note}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-xs text-slate-400 mt-3 italic">
            Each level is a refinement — the orientation tolerance must be smaller than the location tolerance.
          </div>
        </div>

        <Callout color="slate">
          <strong>Thread holes (Sheet 8):</strong> M1.0×0.25 tap holes use
          {' '}<code className="text-xs bg-slate-200 px-1 rounded">⊕ Ø0.100 | N1 R</code> — position
          referencing local datum N1 with RFS (default). Flag note 29 adds: "Thread hole position,
          measure <em>after thread tapping</em>, CPK≥1.0 OK." This is important: the position is
          measured on the finished thread, not the drilled hole — because the tapping operation can
          shift the center. The in-process approach accounts for the complete manufacturing process.
        </Callout>

        <div className="flex flex-wrap gap-2 pt-1">
          <UnitLink to="/unit-6" label="Unit 6 — Orientation" color="#06b6d4" />
          <UnitLink to="/unit-12" label="Unit 12 — Position" color="#7c3aed" />
          <UnitLink to="/unit-3" label="Unit 3 — RFS Modifier" color="#10b981" />
        </div>
      </Section>

      {/* ── Section 5: Local DRFs ── */}
      <Section title="5 · Multiple Local Datum Reference Frames" accent="#f43f5e">
        <div className="text-sm text-slate-600 leading-relaxed">
          The main A|B|C DRF works for features spanning the full housing. But local functional areas —
          the crown, the button, the speaker — each have their own local DRF derived from the
          features in that zone. This is <em>exactly</em> the Unit 10 concept of multiple DRFs.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 items-start">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              name: 'Crown Area — Datums G, H',
              sheets: 'Sheets 8–9',
              color: '#f43f5e',
              desc: 'Datum G is the crown bore axis. Datum H is established from measurement points H1–H8 around the crown ring. Local DRF captures the crown\'s functional mating surface — tolerances like ⊕Ø0.060|G|H control port hole location relative to the crown itself, not the whole housing.',
              units: [
                <UnitLink key="u10" to="/unit-10" label="Unit 10 — Multiple DRFs" color="#f43f5e" />,
              ],
            },
            {
              name: 'Button Area — Datum L',
              sheets: 'Sheet 7',
              color: '#8b5cf6',
              desc: '"L datum defined by best fit plane of points BF1–BF6." The button flange has 6 measurement points that define a best-fit plane for datum L. This means the button\'s position and profile are measured from the button flange itself — not the overall housing — because that is the functional mating interface for the button mechanism.',
              units: [
                <UnitLink key="u10" to="/unit-10" label="Unit 10 — Multiple DRFs" color="#f43f5e" />,
                <UnitLink key="u4" to="/unit-4" label="Unit 4 — DRF" color="#f59e0b" />,
              ],
            },
            {
              name: 'Thread References — N1, N2',
              sheets: 'Sheet 8',
              color: '#06b6d4',
              desc: 'Datum N1 and N2 are local thread boss references. Thread position uses N1|R rather than A|B|C because the screw must position correctly relative to its mating boss — not relative to the entire watch housing. The R flag signifies RFS on the datum.',
              units: [
                <UnitLink key="u7" to="/unit-7" label="Unit 7 — MMB/RMB Modifiers" color="#64748b" />,
              ],
            },
            {
              name: 'Crown Bore — Datum U',
              sheets: 'Sheet 10',
              color: '#059669',
              desc: 'The crown cylindrical bore is referenced as Datum U in Section BD–BD. The T-cut surface between CC1–CC2 is controlled clockwise with ⊕Ø0.080|H|G|A — a three-datum FCF using both the local crown datums and the primary housing datum A. This chains the local and global DRFs together for critical assembly features.',
              units: [
                <UnitLink key="u10" to="/unit-10" label="Unit 10 — Global vs Local DRF" color="#f43f5e" />,
              ],
            },
          ].map(({ name, sheets, color, desc, units }) => (
            <div key={name} className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-700">{name}</div>
                  <div className="text-xs text-slate-400">{sheets}</div>
                </div>
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
              </div>
              <div className="px-3 py-3 space-y-2">
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
                <div className="flex flex-wrap gap-1.5">{units}</div>
              </div>
            </div>
          ))}
        </div>
          <DrawingRef imgSrc="/drawings/sections/s5_crown-09.jpg" page={9} label="Sheet 9 — Crown Area (Datums G/H)" hint="Local datum G (bore axis) and H (8-point ring) for crown features" />
        </div>

        <Callout color="amber">
          <strong>Pattern to recognize:</strong> When you see FCFs referencing datums that are
          <em> not</em> A, B, or C — like <code className="text-xs bg-amber-100 px-1 rounded">G|H</code>,
          {' '}<code className="text-xs bg-amber-100 px-1 rounded">N1|R</code>,
          {' '}<code className="text-xs bg-amber-100 px-1 rounded">U</code> — it means a local DRF is
          being used. The designer is saying: "measure this feature relative to its own functional
          environment, not the whole part." This is common on complex consumer electronics where
          different zones have independent assembly requirements.
        </Callout>

        <div className="flex flex-wrap gap-2 pt-1">
          <UnitLink to="/unit-10" label="Unit 10 — Advanced Datum Concepts" color="#f43f5e" />
          <UnitLink to="/unit-4" label="Unit 4 — Datum Reference Frame" color="#f59e0b" />
        </div>
      </Section>

      {/* ── Section 6: Statistical Tolerancing ── */}
      <Section title="6 · Statistical Tolerancing &amp; CPK Requirements" accent="#64748b">
        <div className="text-sm text-slate-600 leading-relaxed">
          Apple's drawing uses <strong>statistical tolerance notation</strong> (the ⊠ symbol from
          ASME Y14.5) alongside explicit CPK requirements — a practical quality system requirement
          that goes beyond standard GD&T into manufacturing process control.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 items-start">
          <div className="space-y-3">
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-slate-50 px-4 py-2 border-b border-slate-200">
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Statistical Tolerance Symbol (⊠) — Notes 7 &amp; 8
                </span>
              </div>
              <div className="px-4 py-3 text-sm text-slate-600 space-y-2 leading-relaxed">
                <p>
                  Note 7: <em>"Tolerances designated with the symbol ⊠ shall be produced with
                  statistical tolerance process controls."</em>
                </p>
                <p>
                  Note 8: <em>"All tolerances designated with ⊠ are statistical tolerances (ST, CPK, ETC).
                  In order to use the tolerances, a feature process (CP, CPK) of the part must be
                  validated and approved by an Apple MQE."</em>
                </p>
                <p>
                  This means: features marked ⊠ may use a wider tolerance on individual parts, as long
                  as the <em>process</em> (measured by CPK) is proven capable. The tradeoff is tighter
                  manufacturing control for looser individual-part tolerances.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="border border-slate-200 rounded-xl p-4">
                <div className="text-sm font-bold text-slate-700 mb-2">CPK ≥ 1.0 OK</div>
                <div className="text-xs text-slate-600 leading-relaxed space-y-1">
                  <p>Required for most dimensions flagged with ⊠</p>
                  <p>CPK = 1.0 means the process mean is 3σ from the nearest spec limit</p>
                  <p>Corresponds to ~0.27% defect rate (2700 PPM) — baseline acceptance</p>
                </div>
              </div>
              <div className="border border-amber-200 bg-amber-50 rounded-xl p-4">
                <div className="text-sm font-bold text-amber-800 mb-2">CPK ≥ 1.33 Required</div>
                <div className="text-xs text-amber-700 leading-relaxed space-y-1">
                  <p>Note 30: "SPK port dimension CPK≥1.33 required. Report CA value, CA≥0.4 OK"</p>
                  <p>CPK = 1.33 means 4σ from spec limit — tighter process control</p>
                  <p>Corresponds to ~64 PPM defect rate — required for critical sealing dimensions</p>
                  <p>CA ≥ 0.4 additionally requires process accuracy (mean centering)</p>
                </div>
              </div>
            </div>
          </div>
          <DrawingRef imgSrc="/drawings/sections/s6_notes-01.jpg" page={1} label="Sheet 1 — Notes 7 & 8 (Statistical Tolerance)" hint="⊠ symbol definition and CPK process control requirements" />
        </div>

        <Callout color="slate">
          <strong>Gauge note 17:</strong> "Gauge specified dims. Provide inspection and gauge plan
          to Apple PD and MQE teams. Must pass engagement ERS 099-04184. CPK≥1.0 OK with 100% gauge."
          This is the Paper Gage concept from Unit 5 applied in production: a dedicated gauge must
          achieve CPK≥1.0 before it is accepted as an inspection tool.
        </Callout>

        <div className="flex flex-wrap gap-2 pt-1">
          <UnitLink to="/unit-1" label="Unit 1 — GD&T Symbols" color="#3b82f6" />
          <UnitLink to="/unit-5" label="Unit 5 — Inspection Plans" color="#ef4444" />
        </div>
      </Section>

      {/* ── Section 7: Thread callouts ── */}
      <Section title="7 · Thread Callouts — M0.8, M1.0, M1.2 Taps" accent="#06b6d4">
        <div className="text-sm text-slate-600 leading-relaxed">
          The housing contains miniature threaded holes (M0.8, M1.0, M1.2) for securing the display,
          button mechanisms, and crown assembly. Sheet 1 Notes 13–15 define the thread specifications,
          and each thread hole has an associated position FCF.
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-5 items-start">
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-left">
                  <th className="px-3 py-2 border border-slate-200 font-semibold text-slate-600">Thread</th>
                  <th className="px-3 py-2 border border-slate-200 font-semibold text-slate-600">Major Ø</th>
                  <th className="px-3 py-2 border border-slate-200 font-semibold text-slate-600">Pitch Ø</th>
                  <th className="px-3 py-2 border border-slate-200 font-semibold text-slate-600">Minor Ø</th>
                  <th className="px-3 py-2 border border-slate-200 font-semibold text-slate-600">Position FCF</th>
                  <th className="px-3 py-2 border border-slate-200 font-semibold text-slate-600">When Measured</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    thread: 'M0.8 × 0.20P', major: '0.800', pitch: '0.670–0.720', minor: '0.541–0.631',
                    pos: 'Ø0.100 | A B C', when: 'After tapping (Note 13)',
                  },
                  {
                    thread: 'M1.0 × 0.25P', major: '1.000', pitch: '0.839–0.895', minor: '0.729–0.785',
                    pos: 'Ø0.100 | Nx R', when: 'After tapping (Note 29)',
                  },
                  {
                    thread: 'M1.2 × 0.25P', major: '1.200', pitch: '1.029–1.109', minor: '0.929–1.009',
                    pos: 'Ø0.100 | A B C', when: 'After tapping (Note 15)',
                  },
                ].map((r) => (
                  <tr key={r.thread} className="border-b border-slate-100">
                    <td className="px-3 py-2 border border-slate-200 font-mono font-bold text-slate-700">{r.thread}</td>
                    <td className="px-3 py-2 border border-slate-200 font-mono">{r.major}</td>
                    <td className="px-3 py-2 border border-slate-200 font-mono">{r.pitch}</td>
                    <td className="px-3 py-2 border border-slate-200 font-mono">{r.minor}</td>
                    <td className="px-3 py-2 border border-slate-200 font-mono text-purple-700">{r.pos}</td>
                    <td className="px-3 py-2 border border-slate-200 text-slate-500">{r.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DrawingRef imgSrc="/drawings/sections/s7_threads-08.jpg" page={8} label="Sheet 8 — Thread Holes" hint="M1.0×0.25 position with local datum N1, Note 29 (measure post-tap)" />
        </div>

        <Callout color="blue">
          <strong>Measuring position after tapping:</strong> Note 29 specifies position is measured
          post-tap. This is because the tapping tool deflects slightly from the drilled hole center.
          Measuring the drilled hole position alone would pass QC even if the threaded feature is
          off-location. Apple requires measurement at the final functional feature — the thread.
        </Callout>

        <div className="flex flex-wrap gap-2 pt-1">
          <UnitLink to="/unit-12" label="Unit 12 — Position Tolerances" color="#7c3aed" />
          <UnitLink to="/unit-5" label="Unit 5 — Inspection Plans" color="#ef4444" />
        </div>
      </Section>

      {/* ── Section 8: Quick Reference ── */}
      <Section title="Drawing Quick Reference — GD&T Controls Summary" accent="#3b82f6">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-slate-800 text-white text-left">
                <th className="px-3 py-2 rounded-tl-lg">GD&T Control</th>
                <th className="px-3 py-2">Location on Drawing</th>
                <th className="px-3 py-2">Functional Reason</th>
                <th className="px-3 py-2 rounded-tr-lg">Learn in</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <SummaryRow
                concept="Datum Centerplane (B, C)"
                location="Sheet 1"
                why="Average plane from 4 pts — handles curved housing sides"
                unitLinks={[<UnitLink key="u10" to="/unit-10" label="Unit 10" color="#f43f5e" />]}
              />
              <SummaryRow
                concept="Profile of Surface (unequal)"
                location="Sheet 5 — FC Opening"
                why="0.020 inward / 0.040 outward; crystal fit + seal"
                unitLinks={[<UnitLink key="u11" to="/unit-11" label="Unit 11" color="#f97316" />]}
              />
              <SummaryRow
                concept="Flatness"
                location="Sheets 5, 6, 8"
                why="Sealing surfaces for waterproofing"
                unitLinks={[<UnitLink key="u11" to="/unit-11" label="Unit 11" color="#f97316" />]}
              />
              <SummaryRow
                concept="Position ⊕ Ø0.100 | A B C"
                location="Sheet 7 — Speaker holes"
                why="10× hole pattern located from full housing DRF"
                unitLinks={[<UnitLink key="u12" to="/unit-12" label="Unit 12" color="#7c3aed" />]}
              />
              <SummaryRow
                concept="Perpendicularity refinement"
                location="Sheet 7 — Speaker holes"
                why="Hole axis tilt controlled tighter than location"
                unitLinks={[<UnitLink key="u6" to="/unit-6" label="Unit 6" color="#06b6d4" />]}
              />
              <SummaryRow
                concept="Local DRFs (G, H, L, N, U)"
                location="Sheets 7, 8, 9, 10"
                why="Crown, button, thread areas measured from local datums"
                unitLinks={[<UnitLink key="u10" to="/unit-10" label="Unit 10" color="#f43f5e" />]}
              />
              <SummaryRow
                concept="Statistical tol. ⊠ + CPK"
                location="Throughout (Notes 7, 8, 30)"
                why="Process control required for critical dimensions"
                unitLinks={[<UnitLink key="u5" to="/unit-5" label="Unit 5" color="#ef4444" />]}
              />
              <SummaryRow
                concept="Thread position (post-tap)"
                location="Sheet 8 — M1.0 taps"
                why="Final thread measured, not drilled hole"
                unitLinks={[<UnitLink key="u12" to="/unit-12" label="Unit 12" color="#7c3aed" />]}
              />
              <SummaryRow
                concept="Free state note"
                location="Sheet 1 — Note 6"
                why="Tolerances apply in restrained/mating condition"
                unitLinks={[<UnitLink key="u9" to="/unit-9" label="Unit 9" color="#14b8a6" />]}
              />
              <SummaryRow
                concept="Basic dimensions"
                location="All sheets"
                why="Exact coordinates with no tolerance — tolerance lives in FCF"
                unitLinks={[<UnitLink key="u1" to="/unit-1" label="Unit 1" color="#3b82f6" />]}
              />
            </tbody>
          </table>
        </div>
      </Section>

      {/* ── Key Takeaways ── */}
      <div className="bg-slate-900 rounded-2xl p-6 space-y-4">
        <div className="text-white font-bold text-base">Key Takeaways from a Real Apple Drawing</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              n: '1', t: 'GD&T is functional',
              d: 'Every tolerance on this drawing traces to a function: sealing, assembly, appearance, or acoustic performance.',
            },
            {
              n: '2', t: 'Datums are carefully chosen',
              d: 'The A|B|C hierarchy reflects mating surfaces (wrist contact, housing centering) — not machining convenience.',
            },
            {
              n: '3', t: 'Profile dominates complex geometry',
              d: 'The crystal opening, split line, and button contours use profile — not ±dimensions — because the geometry is 3D.',
            },
            {
              n: '4', t: 'Multiple DRFs are normal',
              d: 'Complex assemblies have multiple functional zones; a single DRF cannot capture all of them precisely.',
            },
            {
              n: '5', t: 'Quality is built-in',
              d: 'CPK requirements make process capability a drawing requirement, not just a supplier choice.',
            },
            {
              n: '6', t: 'Tolerance hierarchy is real',
              d: 'Every speaker hole has both position (Ø0.100) and perpendicularity (0.030) — the textbook hierarchy applied.',
            },
          ].map(({ n, t, d }) => (
            <div key={n} className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{n}</div>
              <div>
                <div className="text-white text-sm font-semibold">{t}</div>
                <div className="text-slate-400 text-xs leading-relaxed mt-0.5">{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
