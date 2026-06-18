import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { units } from '../../data/units'

const phaseLabels = {
  core:        'Core — Units 1–6',
  advanced:    'Advanced — Units 7–13',
  application: 'Application',
  'real-case': 'Real Case',
}

const phaseOrder = ['core', 'advanced', 'application', 'real-case']

export default function Sidebar({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const trimmed = query.trim().toLowerCase()

  const results = trimmed.length < 2 ? [] : units.flatMap(unit => {
    const matches = []
    if (unit.title.toLowerCase().includes(trimmed) || unit.number.toLowerCase().includes(trimmed)) {
      matches.push({ unit, label: unit.title, type: 'unit' })
    }
    unit.topics.forEach(topic => {
      if (topic.toLowerCase().includes(trimmed)) {
        matches.push({ unit, label: topic, type: 'topic' })
      }
    })
    return matches
  })

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-30 flex flex-col
          w-64 bg-white text-slate-700 border-r border-slate-200
          transform transition-transform duration-200 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo / Header */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-200">
          <div className="flex-shrink-0">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="11" stroke="#3b82f6" strokeWidth="2.5" />
              <line x1="5"  y1="16" x2="27" y2="16" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="16" y1="5"  x2="16" y2="27" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <div className="text-slate-900 font-bold text-sm leading-tight">GD&amp;T Interactive</div>
            <div className="text-slate-400 text-xs">ASME Y14.5-2018</div>
          </div>
          <button
            className="ml-auto lg:hidden text-slate-400 hover:text-slate-700"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        {/* Home link */}
        <div className="px-3 pt-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors
               ${isActive
                ? 'bg-blue-600 text-white font-medium'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`
            }
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Dashboard
          </NavLink>
        </div>

        {/* Search */}
        <div className="px-3 pt-3 pb-1">
          <div className="relative">
            <svg className="absolute left-2.5 top-2 text-slate-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search topics…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full bg-slate-50 text-slate-700 placeholder-slate-400 text-xs rounded-lg pl-8 pr-7 py-2 border border-slate-200 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
            />
            {query && (
              <button onClick={() => setQuery('')}
                className="absolute right-2 top-1.5 text-slate-400 hover:text-slate-600">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Search results */}
        {trimmed.length >= 2 ? (
          <div className="flex-1 overflow-y-auto px-3 pb-2">
            {results.length === 0 ? (
              <div className="text-xs text-slate-400 px-2 py-4 text-center">No results for "{query}"</div>
            ) : (
              <div className="space-y-0.5 mt-1">
                {results.map((r, i) => (
                  <button key={i}
                    onClick={() => { navigate(`/${r.unit.slug}`); setQuery(''); onClose() }}
                    className="w-full text-left flex items-start gap-2 px-2 py-2 rounded-lg hover:bg-slate-100 transition-colors group">
                    <span className="flex-shrink-0 w-2 h-2 rounded-full mt-1" style={{ backgroundColor: r.unit.color }} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-slate-700 group-hover:text-slate-900 leading-snug truncate">{r.label}</div>
                      <div className="text-xs text-slate-400">{r.unit.number}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Unit list */
          <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-4">
            {phaseOrder.map(phase => {
              const phaseUnits = units.filter(u => u.phase === phase)
              if (phaseUnits.length === 0) return null
              return (
                <div key={phase}>
                  <div className="px-3 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {phaseLabels[phase]}
                  </div>
                  <div className="space-y-0.5">
                    {phaseUnits.map(unit => (
                      <UnitNavItem key={unit.id} unit={unit} onNavigate={onClose} />
                    ))}
                  </div>
                </div>
              )
            })}
          </nav>
        )}

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-200 text-xs text-slate-400">
          Based on ASME Y14.5-2018
        </div>
      </aside>
    </>
  )
}

function UnitNavItem({ unit, onNavigate }) {
  if (!unit.available) {
    return (
      <div className="flex items-start gap-2 px-3 py-2 rounded-lg text-slate-400 cursor-not-allowed select-none">
        <UnitDot color={unit.color} dim />
        <div className="flex-1 min-w-0">
          <div className="text-xs font-semibold">{unit.number}</div>
          <div className="text-xs truncate">{unit.title}</div>
        </div>
        <span className="mt-0.5 flex-shrink-0 text-xs bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded">soon</span>
      </div>
    )
  }

  return (
    <NavLink
      to={`/${unit.slug}`}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-start gap-2 px-3 py-2 rounded-lg transition-colors group
         ${isActive
          ? 'bg-slate-100 text-slate-900 font-medium'
          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`
      }
    >
      {({ isActive }) => (
        <>
          <UnitDot color={unit.color} dim={false} />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold leading-tight">{unit.number}</div>
            <div className="text-xs leading-tight truncate opacity-75">{unit.title}</div>
          </div>
          {isActive && (
            <svg className="mt-1 flex-shrink-0 text-slate-400" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          )}
        </>
      )}
    </NavLink>
  )
}

function UnitDot({ color, dim }) {
  return (
    <span
      className="flex-shrink-0 w-2 h-2 rounded-full mt-1"
      style={{ backgroundColor: dim ? '#cbd5e1' : color }}
    />
  )
}
