import { useState, useMemo, useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { glossary, glossaryCategories } from '../../data/glossary'
import { units } from '../../data/units'

export default function GlossaryPanel({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const inputRef = useRef(null)

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150)
    } else {
      setQuery('')
      setActiveCategory('all')
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape' && isOpen) onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return glossary.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory
      if (!matchesCategory) return false
      if (!q) return true
      return (
        item.term.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        (item.formula || '').toLowerCase().includes(q) ||
        (item.note || '').toLowerCase().includes(q)
      )
    })
  }, [query, activeCategory])

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/25 z-40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Slide-over panel */}
      <div
        className={`fixed top-0 right-0 h-full z-50 bg-white shadow-2xl flex flex-col
          transition-transform duration-300 ease-in-out
          w-full sm:w-[420px]
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 bg-slate-900 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white font-bold text-sm leading-tight">GD&amp;T Glossary</div>
            <div className="text-slate-400 text-xs">{glossary.length} terms · ASME Y14.5-2018</div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1 flex-shrink-0"
            aria-label="Close glossary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-3 border-b border-slate-200 flex-shrink-0">
          <div className="relative">
            <svg
              className="absolute left-3 top-2.5 text-slate-400 pointer-events-none"
              width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              placeholder="Search — try RFS, bonus, datum, runout…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full border border-slate-200 rounded-lg pl-8 pr-8 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Category filters */}
        <div className="px-4 py-2 border-b border-slate-100 flex-shrink-0 overflow-x-auto">
          <div className="flex gap-1.5 min-w-max pb-0.5">
            {Object.entries(glossaryCategories).map(([key, { label }]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap transition-colors
                  ${activeCategory === key
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="px-4 py-1.5 text-xs text-slate-400 flex-shrink-0 border-b border-slate-50">
          {results.length === 0
            ? 'No results'
            : `${results.length} term${results.length !== 1 ? 's' : ''}${query ? ` for "${query}"` : ''}`
          }
        </div>

        {/* Term list */}
        <div className="flex-1 overflow-y-auto">
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-center px-6">
              <div className="text-2xl mb-2">🔍</div>
              <div className="text-sm font-medium text-slate-600 mb-1">No terms found</div>
              <div className="text-xs text-slate-400">Try a different search or clear the filter</div>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {results.map(item => (
                <GlossaryEntry key={item.id} item={item} onClose={onClose} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

function GlossaryEntry({ item, onClose }) {
  const [expanded, setExpanded] = useState(false)
  const catMeta = glossaryCategories[item.category]
  const relatedUnitObjects = (item.relatedUnits || [])
    .map(id => units.find(u => u.id === id))
    .filter(Boolean)

  return (
    <div
      className="px-4 py-3 hover:bg-slate-50 cursor-pointer select-none"
      onClick={() => setExpanded(e => !e)}
    >
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          {/* Term + badge */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-sm text-slate-900">{item.term}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded font-medium text-white flex-shrink-0 ${catMeta?.color || 'bg-slate-400'}`}>
              {catMeta?.label || item.category}
            </span>
          </div>

          {/* Full name */}
          <div className="text-xs text-slate-500 mt-0.5 leading-tight">{item.fullName}</div>

          {/* Definition preview (collapsed) */}
          {!expanded && (
            <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
              {item.definition}
            </p>
          )}

          {/* Expanded content */}
          {expanded && (
            <div className="mt-2 space-y-2.5">
              <p className="text-xs text-slate-700 leading-relaxed">{item.definition}</p>

              {item.formula && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Formula</div>
                  <pre className="text-xs text-slate-800 whitespace-pre-wrap font-mono leading-relaxed">
                    {item.formula}
                  </pre>
                </div>
              )}

              {item.note && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  <div className="flex gap-1.5 items-start">
                    <svg className="flex-shrink-0 mt-0.5 text-amber-500" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <p className="text-xs text-amber-800 leading-relaxed">{item.note}</p>
                  </div>
                </div>
              )}

              {relatedUnitObjects.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                  <span className="text-xs text-slate-400">See in:</span>
                  {relatedUnitObjects.map(unit => (
                    <NavLink
                      key={unit.id}
                      to={`/${unit.slug}`}
                      onClick={e => { e.stopPropagation(); onClose() }}
                      className="text-xs px-2 py-0.5 rounded font-medium text-white hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: unit.color }}
                    >
                      {unit.number}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Expand chevron */}
        <svg
          className={`flex-shrink-0 text-slate-300 transition-transform duration-200 mt-0.5 ${expanded ? 'rotate-180' : ''}`}
          width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </div>
  )
}
