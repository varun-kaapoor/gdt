import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import GlossaryPanel from './GlossaryPanel'
import ChatPanel from './ChatPanel'
import { units } from '../../data/units'

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [glossaryOpen, setGlossaryOpen] = useState(false)
  const location = useLocation()

  // Find current unit for breadcrumb
  const slug = location.pathname.replace('/', '')
  const currentUnit = units.find(u => u.slug === slug)

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top bar */}
        <header className="flex items-center gap-4 px-6 py-3 bg-white border-b border-slate-200 flex-shrink-0">
          <button
            className="lg:hidden text-slate-600 hover:text-slate-900"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6"  x2="21" y2="6"  />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>GD&amp;T Interactive</span>
            {currentUnit && (
              <>
                <span className="text-slate-300">/</span>
                <span
                  className="font-medium px-2 py-0.5 rounded text-white text-xs"
                  style={{ backgroundColor: currentUnit.color }}
                >
                  {currentUnit.number}
                </span>
                <span className="text-slate-700 font-medium truncate max-w-xs">
                  {currentUnit.title}
                </span>
              </>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Glossary button */}
            <button
              onClick={() => setGlossaryOpen(true)}
              className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-blue-600 bg-slate-100 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 px-3 py-1.5 rounded-full transition-colors"
              title="GD&T Glossary"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              <span className="hidden sm:inline">Glossary</span>
            </button>

            {/* Standard badge */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              ASME Y14.5-2018
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      <GlossaryPanel isOpen={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
      <ChatPanel />
    </div>
  )
}
