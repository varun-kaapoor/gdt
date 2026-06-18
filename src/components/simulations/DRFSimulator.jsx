/**
 * DRFSimulator — interactive Datum Reference Frame simulator.
 *
 * Shows an isometric rectangular part. User clicks on faces/features
 * to assign as Primary / Secondary / Tertiary datum.
 * DOF counter shows which of the 6 degrees of freedom are constrained.
 */

import { useState } from 'react'

// Degrees of freedom definitions
const ALL_DOF = [
  { id: 'tx', label: 'X', type: 'translate', axis: 'X' },
  { id: 'ty', label: 'Y', type: 'translate', axis: 'Y' },
  { id: 'tz', label: 'Z', type: 'translate', axis: 'Z' },
  { id: 'rx', label: 'u', type: 'rotate',    axis: 'X' },
  { id: 'ry', label: 'v', type: 'rotate',    axis: 'Y' },
  { id: 'rz', label: 'w', type: 'rotate',    axis: 'Z' },
]

// Datum feature types and what DOF they constrain when primary
const FEATURE_CONFIGS = {
  top_face: {
    label: 'Top Planar Surface',
    icon: '▭',
    color: '#3b82f6',
    dof: { primary: ['tz', 'rx', 'ry'], secondary: ['ty', 'rz'], tertiary: ['tx'] },
    description: 'A primary planar face constrains 1 translation (Z) and 2 rotations (u,v).',
  },
  front_face: {
    label: 'Front Planar Surface',
    icon: '▭',
    color: '#8b5cf6',
    dof: { primary: ['ty', 'rx', 'rz'], secondary: ['tz', 'ry'], tertiary: ['tx'] },
    description: 'A primary planar face constrains 1 translation (Y) and 2 rotations (u,w).',
  },
  right_face: {
    label: 'Right Planar Surface',
    icon: '▭',
    color: '#10b981',
    dof: { primary: ['tx', 'ry', 'rz'], secondary: ['tz', 'rx'], tertiary: ['ty'] },
    description: 'A primary planar face constrains 1 translation (X) and 2 rotations (v,w).',
  },
  hole_b: {
    label: 'Cylindrical Hole',
    icon: '○',
    color: '#ef4444',
    dof: { primary: ['tx', 'ty', 'rx', 'ry'], secondary: ['tz', 'rz'], tertiary: [] },
    description: 'A primary cylindrical feature constrains 2 translations (X,Y) and 2 rotations (u,v).',
  },
}

// Isometric projection helper (2D screen coords from 3D)
function iso(x, y, z, cx = 160, cy = 120, scale = 38) {
  return {
    x: cx + (x - y) * scale * 0.866,
    y: cy + ((x + y) * scale * 0.5) - z * scale,
  }
}

function isoP(x, y, z) {
  const p = iso(x, y, z)
  return `${p.x},${p.y}`
}

const W = 3.2, D = 2.4, H2 = 1.6  // box dimensions in iso units

export default function DRFSimulator() {
  const [datums, setDatums] = useState({
    primary:   null,
    secondary: null,
    tertiary:  null,
  })
  const [hoveredFace, setHoveredFace] = useState(null)

  // Which DOF are constrained
  const constrainedDof = new Set()
  const order = ['primary', 'secondary', 'tertiary']
  order.forEach(rank => {
    const feat = datums[rank]
    if (feat && FEATURE_CONFIGS[feat]) {
      FEATURE_CONFIGS[feat].dof[rank]?.forEach(d => constrainedDof.add(d))
    }
  })

  const freeCount = 6 - constrainedDof.size

  const assignDatum = (faceId) => {
    setDatums(prev => {
      // Already assigned? Remove it
      for (const rank of order) {
        if (prev[rank] === faceId) {
          const next = { ...prev }
          // Shift up: if primary removed, move secondary→primary, tertiary→secondary
          if (rank === 'primary') {
            next.primary   = prev.secondary
            next.secondary = prev.tertiary
            next.tertiary  = null
          } else if (rank === 'secondary') {
            next.secondary = prev.tertiary
            next.tertiary  = null
          } else {
            next.tertiary = null
          }
          return next
        }
      }
      // Assign to next available slot
      if (!prev.primary)   return { ...prev, primary: faceId }
      if (!prev.secondary) return { ...prev, secondary: faceId }
      if (!prev.tertiary)  return { ...prev, tertiary: faceId }
      // All slots full — replace tertiary
      return { ...prev, tertiary: faceId }
    })
  }

  const getRank = (faceId) => order.find(r => datums[r] === faceId) || null

  // Face fill colors
  const faceColor = (faceId, baseColor) => {
    const rank = getRank(faceId)
    if (rank === 'primary')   return '#3b82f6'
    if (rank === 'secondary') return '#f59e0b'
    if (rank === 'tertiary')  return '#10b981'
    if (hoveredFace === faceId) return '#e2e8f0'
    return baseColor
  }

  const faceOpacity = (faceId) => getRank(faceId) ? 0.7 : 0.45

  return (
    <div className="space-y-5">

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
        <strong>How to use:</strong> Click on a face or feature on the part to assign it as a datum.
        Click again to remove it. Primary → Secondary → Tertiary — in order.
      </div>

      <div className="flex gap-6 flex-wrap">

        {/* ── 3D Part Visualization ── */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center gap-3">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            Click a face to assign datum
          </div>

          <svg width="320" height="240" style={{ cursor: 'pointer' }}>
            {/* ── Top Face (A candidate) ── */}
            <polygon
              points={[
                isoP(0, 0, H2), isoP(W, 0, H2),
                isoP(W, D, H2), isoP(0, D, H2),
              ].join(' ')}
              fill={faceColor('top_face', '#93c5fd')}
              fillOpacity={faceOpacity('top_face')}
              stroke={getRank('top_face') ? '#1e293b' : '#64748b'}
              strokeWidth={getRank('top_face') ? 2.5 : 1.5}
              className="transition-all"
              onClick={() => assignDatum('top_face')}
              onMouseEnter={() => setHoveredFace('top_face')}
              onMouseLeave={() => setHoveredFace(null)}
            />
            {/* Label A */}
            {(() => {
              const c = iso(W / 2, D / 2, H2 + 0.15)
              const rank = getRank('top_face')
              return rank ? (
                <text x={c.x} y={c.y} textAnchor="middle" fontSize="11"
                  fontWeight="700" fill="white">
                  {rank === 'primary' ? 'A' : rank === 'secondary' ? 'B' : 'C'}
                </text>
              ) : (
                <text x={c.x} y={c.y} textAnchor="middle" fontSize="9" fill="#475569">top</text>
              )
            })()}

            {/* ── Front Face (B candidate) ── */}
            <polygon
              points={[
                isoP(0, 0, 0),  isoP(W, 0, 0),
                isoP(W, 0, H2), isoP(0, 0, H2),
              ].join(' ')}
              fill={faceColor('front_face', '#a78bfa')}
              fillOpacity={faceOpacity('front_face')}
              stroke={getRank('front_face') ? '#1e293b' : '#64748b'}
              strokeWidth={getRank('front_face') ? 2.5 : 1.5}
              className="transition-all"
              onClick={() => assignDatum('front_face')}
              onMouseEnter={() => setHoveredFace('front_face')}
              onMouseLeave={() => setHoveredFace(null)}
            />
            {(() => {
              const c = iso(W / 2, 0, H2 / 2)
              const rank = getRank('front_face')
              return rank ? (
                <text x={c.x} y={c.y} textAnchor="middle" fontSize="11"
                  fontWeight="700" fill="white">
                  {rank === 'primary' ? 'A' : rank === 'secondary' ? 'B' : 'C'}
                </text>
              ) : (
                <text x={c.x} y={c.y} textAnchor="middle" fontSize="9" fill="#475569">front</text>
              )
            })()}

            {/* ── Right Face (C candidate) ── */}
            <polygon
              points={[
                isoP(W, 0, 0),  isoP(W, D, 0),
                isoP(W, D, H2), isoP(W, 0, H2),
              ].join(' ')}
              fill={faceColor('right_face', '#6ee7b7')}
              fillOpacity={faceOpacity('right_face')}
              stroke={getRank('right_face') ? '#1e293b' : '#64748b'}
              strokeWidth={getRank('right_face') ? 2.5 : 1.5}
              className="transition-all"
              onClick={() => assignDatum('right_face')}
              onMouseEnter={() => setHoveredFace('right_face')}
              onMouseLeave={() => setHoveredFace(null)}
            />
            {(() => {
              const c = iso(W, D / 2, H2 / 2)
              const rank = getRank('right_face')
              return rank ? (
                <text x={c.x + 8} y={c.y} textAnchor="middle" fontSize="11"
                  fontWeight="700" fill="white">
                  {rank === 'primary' ? 'A' : rank === 'secondary' ? 'B' : 'C'}
                </text>
              ) : (
                <text x={c.x + 8} y={c.y} textAnchor="middle" fontSize="9" fill="#475569">right</text>
              )
            })()}

            {/* ── Hole feature on top face ── */}
            {(() => {
              const hx = 1.6, hy = 1.2 // hole center in XY
              const holeCenter = iso(hx, hy, H2)
              const rank = getRank('hole_b')
              const holeColor = rank === 'primary' ? '#3b82f6' : rank === 'secondary' ? '#f59e0b' : rank === 'tertiary' ? '#10b981' : hoveredFace === 'hole_b' ? '#64748b' : '#94a3b8'
              return (
                <g
                  onClick={() => assignDatum('hole_b')}
                  onMouseEnter={() => setHoveredFace('hole_b')}
                  onMouseLeave={() => setHoveredFace(null)}
                  style={{ cursor: 'pointer' }}
                >
                  <ellipse cx={holeCenter.x} cy={holeCenter.y} rx={14} ry={6}
                    fill={rank ? holeColor : '#1e293b'} fillOpacity={rank ? 0.7 : 0.25}
                    stroke={holeColor} strokeWidth={rank ? 2.5 : 1.5} />
                  {rank && (
                    <text x={holeCenter.x} y={holeCenter.y + 4} textAnchor="middle"
                      fontSize="9" fontWeight="700" fill="white">
                      {rank === 'primary' ? 'A' : rank === 'secondary' ? 'B' : 'C'}
                    </text>
                  )}
                </g>
              )
            })()}

            {/* ── Bottom edge lines for depth ── */}
            <line {...lineProps(isoP(0, 0, 0), isoP(W, 0, 0))} />
            <line {...lineProps(isoP(W, 0, 0), isoP(W, D, 0))} />
            <line {...lineProps(isoP(0, D, 0), isoP(0, 0, 0))} strokeDasharray="4 3" />
            <line {...lineProps(isoP(0, D, 0), isoP(W, D, 0))} strokeDasharray="4 3" />
            <line {...lineProps(isoP(0, D, 0), isoP(0, D, H2))} strokeDasharray="4 3" />
            <line {...lineProps(isoP(W, D, 0), isoP(W, D, H2))} />

            {/* ── Coordinate axes ── */}
            {(() => {
              const origin = iso(-0.3, -0.3, 0)
              const xEnd   = iso(0.7, -0.3, 0)
              const yEnd   = iso(-0.3, 0.7, 0)
              const zEnd   = iso(-0.3, -0.3, 0.7)
              return (
                <g strokeWidth="2" strokeLinecap="round">
                  <line x1={origin.x} y1={origin.y} x2={xEnd.x} y2={xEnd.y} stroke="#ef4444" />
                  <text x={xEnd.x + 4} y={xEnd.y + 4} fontSize="9" fill="#ef4444" fontWeight="700">X</text>
                  <line x1={origin.x} y1={origin.y} x2={yEnd.x} y2={yEnd.y} stroke="#22c55e" />
                  <text x={yEnd.x - 12} y={yEnd.y + 4} fontSize="9" fill="#22c55e" fontWeight="700">Y</text>
                  <line x1={origin.x} y1={origin.y} x2={zEnd.x} y2={zEnd.y} stroke="#3b82f6" />
                  <text x={zEnd.x - 4} y={zEnd.y - 4} fontSize="9" fill="#3b82f6" fontWeight="700">Z</text>
                </g>
              )
            })()}
          </svg>

          {/* Face selection buttons */}
          <div className="grid grid-cols-2 gap-2 w-full">
            {Object.entries(FEATURE_CONFIGS).map(([id, cfg]) => {
              const rank = getRank(id)
              return (
                <button
                  key={id}
                  onClick={() => assignDatum(id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium
                    transition-all ${rank
                      ? 'border-transparent text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'}`}
                  style={rank ? {
                    backgroundColor: rank === 'primary' ? '#3b82f6' : rank === 'secondary' ? '#f59e0b' : '#10b981'
                  } : {}}
                >
                  <span>{cfg.icon}</span>
                  <span className="truncate">{cfg.label}</span>
                  {rank && <span className="ml-auto font-bold">
                    {rank === 'primary' ? 'A' : rank === 'secondary' ? 'B' : 'C'}
                  </span>}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── DOF Panel ── */}
        <div className="flex flex-col gap-4 flex-1 min-w-[220px]">

          {/* DOF counter */}
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                Degrees of Freedom
              </div>
              <div className={`text-lg font-bold ${freeCount === 0 ? 'text-green-500' : 'text-slate-700'}`}>
                {freeCount} free
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {ALL_DOF.map(dof => {
                const constrained = constrainedDof.has(dof.id)
                return (
                  <div
                    key={dof.id}
                    className={`rounded-lg p-2 text-center border transition-all duration-300
                      ${constrained
                        ? 'bg-slate-800 border-slate-700 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-400'}`}
                  >
                    <div className="text-xs font-mono opacity-60">{dof.type === 'translate' ? 'T' : 'R'}</div>
                    <div className="font-bold text-sm">{dof.label}</div>
                    <div className={`text-[9px] mt-0.5 ${constrained ? 'text-slate-300' : 'text-slate-300'}`}>
                      {constrained ? '🔒' : '○'}
                    </div>
                  </div>
                )
              })}
            </div>
            {freeCount === 0 && (
              <div className="mt-3 text-center text-xs font-semibold text-green-600 bg-green-50 rounded-lg py-2">
                ✓ Part fully constrained — DRF established
              </div>
            )}
          </div>

          {/* Datum assignment summary */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Datum Assignments
            </div>
            {order.map((rank, i) => {
              const feat = datums[rank]
              const cfg  = feat ? FEATURE_CONFIGS[feat] : null
              const colors = ['#3b82f6', '#f59e0b', '#10b981']
              const letters = ['A', 'B', 'C']
              return (
                <div key={rank} className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                    style={{ backgroundColor: feat ? colors[i] : '#e2e8f0' }}
                  >
                    {feat ? letters[i] : '?'}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-600 capitalize">{rank}</div>
                    <div className="text-xs text-slate-400">
                      {cfg ? cfg.label : 'Not assigned'}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Current description */}
          {hoveredFace && FEATURE_CONFIGS[hoveredFace] && (
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-3 text-xs text-slate-600">
              <div className="font-semibold text-slate-700 mb-1">
                {FEATURE_CONFIGS[hoveredFace].label}
              </div>
              {FEATURE_CONFIGS[hoveredFace].description}
            </div>
          )}

          {/* Reset */}
          <button
            onClick={() => setDatums({ primary: null, secondary: null, tertiary: null })}
            className="text-sm text-slate-500 hover:text-slate-700 underline text-left"
          >
            Reset all datums
          </button>
        </div>
      </div>

      {/* Theory note */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
        <div className="font-semibold mb-1">The 3-2-1 Rule</div>
        A typical three-planar-surface DRF: the <strong>primary</strong> datum plane constrains
        3 DOF (1 translation + 2 rotations), the <strong>secondary</strong> constrains 2 more
        (1 translation + 1 rotation), and the <strong>tertiary</strong> constrains the final
        translation — totalling 6 DOF fully constrained. This is the classic <em>3-2-1 datum setup</em>.
      </div>
    </div>
  )
}

function lineProps(p1, p2) {
  const [x1, y1] = p1.split(',').map(Number)
  const [x2, y2] = p2.split(',').map(Number)
  return { x1, y1, x2, y2, stroke: '#94a3b8', strokeWidth: 1.2 }
}
