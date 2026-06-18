import { Link } from 'react-router-dom'
import { units } from '../data/units'

export default function Home() {
  const coreUnits    = units.filter(u => u.phase === 'core')
  const advancedUnits = units.filter(u => u.phase === 'advanced')
  const appUnits     = units.filter(u => u.phase === 'application')
  const realCaseUnits = units.filter(u => u.phase === 'real-case')

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 space-y-10">

      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 text-white">
        <div className="flex items-start gap-5">
          <div className="flex-shrink-0">
            <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="11" stroke="#3b82f6" strokeWidth="2.5" />
              <line x1="5"  y1="16" x2="27" y2="16" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="16" y1="5"  x2="16" y2="27" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold mb-1">GD&amp;T Interactive</h1>
            <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
              An interactive learning environment for Geometric Dimensioning &{' '}
              Tolerancing per <strong className="text-white">ASME Y14.5-2018</strong>.
              Build FCFs, simulate tolerance zones, explore datum reference frames in real time.
            </p>
            <div className="flex flex-wrap gap-3 mt-4 text-xs">
              <Badge icon="📐" label="ASME Y14.5-2018" />
              <Badge icon="⚙️" label="14 Units" />
              <Badge icon="🎛" label="Interactive Simulations" />
              <Badge icon="📝" label="Workshop Exercises" />
            </div>
          </div>
        </div>
      </div>

      {/* Core Units */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-lg font-bold text-slate-800">Core Concepts</h2>
          <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-2.5 py-1 rounded-full">
            Units 1–6 · Complete these in order
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {coreUnits.map(unit => <UnitCard key={unit.id} unit={unit} />)}
        </div>
      </section>

      {/* Advanced */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-lg font-bold text-slate-800">Advanced Topics</h2>
          <span className="text-xs bg-slate-100 text-slate-500 font-semibold px-2.5 py-1 rounded-full">
            Units 7–13 · After mastering core
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {advancedUnits.map(unit => <UnitCard key={unit.id} unit={unit} />)}
        </div>
      </section>

      {/* Application */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-lg font-bold text-slate-800">Application Exercises</h2>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {appUnits.map(unit => <UnitCard key={unit.id} unit={unit} wide />)}
        </div>
      </section>

      {/* Real Case */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-lg font-bold text-slate-800">Real Case Scenarios</h2>
          <span className="text-xs bg-slate-900 text-white font-semibold px-2.5 py-1 rounded-full">
            Theory → Practice
          </span>
        </div>
        <p className="text-sm text-slate-500 mb-4 leading-relaxed max-w-2xl">
          Walk through actual Apple production drawings and see every GD&T concept from the course
          applied to real parts.
        </p>
        <div className="grid grid-cols-1 gap-4">
          {realCaseUnits.map(unit => <UnitCard key={unit.id} unit={unit} wide />)}
        </div>
      </section>

      {/* Quick Ref */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <QuickRef
          color="#3b82f6"
          title="14 Characteristic Symbols"
          body="Form · Profile · Orientation · Location · Runout"
          icon="◈"
        />
        <QuickRef
          color="#f59e0b"
          title="Feature Control Frame"
          body="Symbol | Tolerance Zone | Datums | Modifiers"
          icon="⊞"
        />
        <QuickRef
          color="#10b981"
          title="Datum Reference Frame"
          body="6 Degrees of Freedom constrained by primary → secondary → tertiary datums"
          icon="⟁"
        />
      </div>
    </div>
  )
}

function UnitCard({ unit, wide }) {
  const content = (
    <div className={`group relative bg-white rounded-xl border border-slate-200 p-5
      transition-all duration-200 hover:shadow-md hover:-translate-y-0.5
      ${!unit.available ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:border-slate-300'}`}>

      {/* Color bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
        style={{ backgroundColor: unit.color }}
      />

      <div className="flex items-start justify-between gap-3 mt-1">
        <div>
          <div className="text-xs font-semibold text-slate-400 mb-1">{unit.number}</div>
          <div className="font-bold text-slate-800 text-sm leading-tight">{unit.title}</div>
          {unit.subtitle && (
            <div className="text-xs text-slate-500 mt-0.5">{unit.subtitle}</div>
          )}
        </div>
        {!unit.available && (
          <span className="flex-shrink-0 text-xs bg-slate-100 text-slate-400 px-2 py-1 rounded-full font-medium">
            Coming soon
          </span>
        )}
        {unit.available && (
          <div
            className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ backgroundColor: unit.color }}
          >
            →
          </div>
        )}
      </div>

      {unit.description && (
        <p className="text-xs text-slate-500 mt-3 leading-relaxed line-clamp-2">
          {unit.description}
        </p>
      )}

      {unit.available && unit.simulations.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {unit.simulations.map(sim => (
            <span key={sim}
              className="text-[10px] bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded-full font-medium">
              {sim.replace(/-/g, ' ')}
            </span>
          ))}
        </div>
      )}
    </div>
  )

  if (!unit.available) return content
  return <Link to={`/${unit.slug}`} className="block no-underline">{content}</Link>
}

function Badge({ icon, label }) {
  return (
    <span className="flex items-center gap-1.5 bg-white/10 text-slate-200 px-3 py-1.5 rounded-full">
      <span>{icon}</span>
      <span>{label}</span>
    </span>
  )
}

function QuickRef({ color, title, body, icon }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl" style={{ color }}>{icon}</span>
        <div className="text-sm font-semibold text-slate-700">{title}</div>
      </div>
      <div className="text-xs text-slate-500 leading-relaxed">{body}</div>
    </div>
  )
}
