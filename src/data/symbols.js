// All 14 GD&T characteristic symbols per ASME Y14.5-2018
// Concentricity and Symmetry are marked deprecated (removed in 2018 standard)

export const CATEGORIES = {
  FORM:        { id: 'form',        label: 'Form',        color: '#3b82f6' },
  PROFILE:     { id: 'profile',     label: 'Profile',     color: '#8b5cf6' },
  ORIENTATION: { id: 'orientation', label: 'Orientation', color: '#10b981' },
  LOCATION:    { id: 'location',    label: 'Location',    color: '#f59e0b' },
  RUNOUT:      { id: 'runout',      label: 'Runout',      color: '#ef4444' },
}

export const gdtSymbols = [
  // ── FORM ─────────────────────────────────────────────────────────────────
  {
    id: 'straightness',
    name: 'Straightness',
    category: 'form',
    datumRequired: false,
    toleranceZone: 'Two parallel lines (surface) or a cylinder (axis)',
    description:
      'Controls how straight a line element or axis is. Applied to a surface, it limits each '
      + 'line element. Applied to an axis, it defines a cylindrical tolerance zone.',
    notes: 'One of the few tolerances that can exceed the limits of size when applied to an axis.',
    fcfUnicode: '⏤',
  },
  {
    id: 'flatness',
    name: 'Flatness',
    category: 'form',
    datumRequired: false,
    toleranceZone: 'Two parallel planes',
    description:
      'Controls how flat a surface is. The entire surface must lie between two parallel planes '
      + 'separated by the tolerance value. No datum is needed.',
    notes: 'Flatness tolerance must be less than the size tolerance (Rule #1).',
    fcfUnicode: '⏥',
  },
  {
    id: 'circularity',
    name: 'Circularity (Roundness)',
    category: 'form',
    datumRequired: false,
    toleranceZone: 'Two concentric circles (annular zone)',
    description:
      'Controls how round each cross-section of a feature is. Each circular cross-section must '
      + 'lie between two concentric circles with a radial difference equal to the tolerance.',
    notes: 'Applied to each cross-section independently — it does not control taper.',
    fcfUnicode: '○',
  },
  {
    id: 'cylindricity',
    name: 'Cylindricity',
    category: 'form',
    datumRequired: false,
    toleranceZone: 'Two coaxial cylinders',
    description:
      'Controls the overall form of a cylindrical feature — straightness, roundness, and taper '
      + 'all at once. The surface must lie between two coaxial cylinders.',
    notes: 'The most comprehensive form control for cylindrical features.',
    fcfUnicode: '⌭',
  },

  // ── PROFILE ──────────────────────────────────────────────────────────────
  {
    id: 'profile_line',
    name: 'Profile of a Line',
    category: 'profile',
    datumRequired: false, // datum optional
    toleranceZone: 'Two offset curves (2D cross-section)',
    description:
      'Controls the shape of a line element (cross-section) of any feature. The tolerance zone '
      + 'is two offset curves centered on the true profile. Datums are optional.',
    notes: 'Less common than Profile of a Surface; used for extruded shapes or cam profiles.',
    fcfUnicode: '⌒',
  },
  {
    id: 'profile_surface',
    name: 'Profile of a Surface',
    category: 'profile',
    datumRequired: false, // datum optional but usually used
    toleranceZone: 'Two offset surfaces (3D)',
    description:
      'Controls the shape, orientation, and location of any 3D surface. The zone is bounded by '
      + 'two surfaces offset equally (or unequally) from the true profile.',
    notes: 'The most versatile GD&T control — can replace many other tolerances.',
    fcfUnicode: '⌓',
  },

  // ── ORIENTATION ───────────────────────────────────────────────────────────
  {
    id: 'angularity',
    name: 'Angularity',
    category: 'orientation',
    datumRequired: true,
    toleranceZone: 'Two parallel planes or cylinder at a specified angle',
    description:
      'Controls the orientation of a surface or axis at a specified angle (other than 90°) '
      + 'relative to a datum. The basic angle must be shown on the drawing.',
    notes: 'Requires a basic angle dimension on the drawing.',
    fcfUnicode: '∠',
  },
  {
    id: 'perpendicularity',
    name: 'Perpendicularity',
    category: 'orientation',
    datumRequired: true,
    toleranceZone: 'Two parallel planes or cylinder at exactly 90°',
    description:
      'Controls how perpendicular (90°) a surface, axis, or center plane is to a datum. '
      + 'Applied to a hole axis, it creates a cylindrical tolerance zone.',
    notes: 'Implied 90° — no basic angle dimension needed.',
    fcfUnicode: '⊥',
  },
  {
    id: 'parallelism',
    name: 'Parallelism',
    category: 'orientation',
    datumRequired: true,
    toleranceZone: 'Two parallel planes or cylinder parallel to datum',
    description:
      'Controls how parallel a surface, axis, or center plane is to a datum. '
      + 'For an axis, creates a cylindrical tolerance zone parallel to the datum axis.',
    notes: 'Implied 0° — no basic angle dimension needed.',
    fcfUnicode: '∥',
  },

  // ── LOCATION ──────────────────────────────────────────────────────────────
  {
    id: 'position',
    name: 'True Position',
    category: 'location',
    datumRequired: true,
    toleranceZone: 'Cylinder, two parallel planes, or sphere',
    description:
      'Controls the location and, when applied to an axis or center plane, also the orientation '
      + 'of a feature relative to a datum reference frame. The most commonly used GD&T control.',
    notes: 'Requires basic dimensions to define the true position. MMC modifier enables bonus tolerance.',
    fcfUnicode: '⊕',
  },
  {
    id: 'concentricity',
    name: 'Concentricity',
    category: 'location',
    datumRequired: true,
    toleranceZone: 'Cylinder coaxial with datum axis',
    description:
      'Controls the location of the median points of a cylindrical feature relative to a datum '
      + 'axis. Extremely difficult to measure — replaced by Position or Runout in most cases.',
    notes: '⚠ Removed from ASME Y14.5-2018. Use Position or Circular Runout instead.',
    deprecated: true,
    fcfUnicode: '◎',
  },
  {
    id: 'symmetry',
    name: 'Symmetry',
    category: 'location',
    datumRequired: true,
    toleranceZone: 'Two parallel planes centered on datum center plane',
    description:
      'Controls the location of median points of a non-cylindrical feature relative to a datum '
      + 'center plane. Similar measurement challenges as concentricity.',
    notes: '⚠ Removed from ASME Y14.5-2018. Use Position instead.',
    deprecated: true,
    fcfUnicode: '≡',
  },

  // ── RUNOUT ────────────────────────────────────────────────────────────────
  {
    id: 'circular_runout',
    name: 'Circular Runout',
    category: 'runout',
    datumRequired: true,
    toleranceZone: 'Annular zone in each cross-section (2D measurement)',
    description:
      'Controls the variation in a single circular cross-section as it rotates 360° around '
      + 'a datum axis. Measured by a dial indicator at a fixed position — per cross-section.',
    notes: 'Simpler to measure than Total Runout. Does not control the overall surface.',
    fcfUnicode: '↗',
  },
  {
    id: 'total_runout',
    name: 'Total Runout',
    category: 'runout',
    datumRequired: true,
    toleranceZone: 'Cylindrical zone for the entire surface',
    description:
      'Controls the total variation across the entire surface as it rotates 360° around '
      + 'a datum axis. The indicator sweeps the full surface — combining roundness, '
      + 'straightness, taper, and coaxiality.',
    notes: 'More stringent than Circular Runout. Controls the entire surface in one tolerance.',
    fcfUnicode: '⇗',
  },
]

export const getSymbolById = (id) => gdtSymbols.find(s => s.id === id)
export const getSymbolsByCategory = (cat) => gdtSymbols.filter(s => s.category === cat)
export const activeSymbols = gdtSymbols.filter(s => !s.deprecated)
