const s = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }

export const IconUndo = () => (
  <svg {...s}><path d="M3 7h7a3 3 0 0 1 0 6H9" /><polyline points="5,4 3,7 5,10" /></svg>
)
export const IconRedo = () => (
  <svg {...s}><path d="M13 7H6a3 3 0 0 0 0 6h1" /><polyline points="11,4 13,7 11,10" /></svg>
)
export const IconBold = () => (
  <svg {...s} strokeWidth="2"><path d="M5 2h4.5a2.5 2.5 0 0 1 0 5H5V2z" /><path d="M5 7h5.5a2.5 2.5 0 0 1 0 5H5V7z" /></svg>
)
export const IconItalic = () => (
  <svg {...s} strokeWidth="2"><line x1="10" y1="2" x2="6" y2="14" /><line x1="7" y1="2" x2="11" y2="2" /><line x1="5" y1="14" x2="9" y2="14" /></svg>
)
export const IconUnderline = () => (
  <svg {...s} strokeWidth="2"><path d="M4 2v5a4 4 0 0 0 8 0V2" /><line x1="3" y1="14" x2="13" y2="14" /></svg>
)
export const IconStrikethrough = () => (
  <svg {...s} strokeWidth="2"><line x1="2" y1="8" x2="14" y2="8" /><path d="M5 3c0 0-1 1 0 2.5S9 7 10 8c1.5 1.5 1 4-2 4s-3-1-3-1" /></svg>
)
export const IconSubscript = () => (
  <svg {...s} strokeWidth="1.5">
    <path d="M2 3l4 5" /><path d="M6 3L2 8" />
    <path d="M10 10c0-.5.5-1 1.5-1s1.5.5 1.5 1c0 1-3 1.5-3 3h3" />
  </svg>
)
export const IconSuperscript = () => (
  <svg {...s} strokeWidth="1.5">
    <path d="M2 8l4 5" /><path d="M6 8L2 13" />
    <path d="M10 3c0-.5.5-1 1.5-1s1.5.5 1.5 1c0 1-3 1.5-3 3h3" />
  </svg>
)
export const IconClearFormat = () => (
  <svg {...s} strokeWidth="1.5">
    <path d="M4 2h8" /><path d="M8 2v5" />
    <line x1="3" y1="14" x2="13" y2="4" strokeWidth="2" stroke="currentColor" />
  </svg>
)
export const IconAlignLeft = () => (
  <svg {...s}><line x1="2" y1="3" x2="14" y2="3" /><line x1="2" y1="6.5" x2="10" y2="6.5" /><line x1="2" y1="10" x2="14" y2="10" /><line x1="2" y1="13.5" x2="10" y2="13.5" /></svg>
)
export const IconAlignCenter = () => (
  <svg {...s}><line x1="2" y1="3" x2="14" y2="3" /><line x1="4" y1="6.5" x2="12" y2="6.5" /><line x1="2" y1="10" x2="14" y2="10" /><line x1="4" y1="13.5" x2="12" y2="13.5" /></svg>
)
export const IconAlignRight = () => (
  <svg {...s}><line x1="2" y1="3" x2="14" y2="3" /><line x1="6" y1="6.5" x2="14" y2="6.5" /><line x1="2" y1="10" x2="14" y2="10" /><line x1="6" y1="13.5" x2="14" y2="13.5" /></svg>
)
export const IconAlignJustify = () => (
  <svg {...s}><line x1="2" y1="3" x2="14" y2="3" /><line x1="2" y1="6.5" x2="14" y2="6.5" /><line x1="2" y1="10" x2="14" y2="10" /><line x1="2" y1="13.5" x2="14" y2="13.5" /></svg>
)
export const IconBulletList = () => (
  <svg {...s}>
    <circle cx="3" cy="4" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="3" cy="8" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="3" cy="12" r="1.5" fill="currentColor" stroke="none" />
    <line x1="7" y1="4" x2="14" y2="4" /><line x1="7" y1="8" x2="14" y2="8" /><line x1="7" y1="12" x2="14" y2="12" />
  </svg>
)
export const IconOrderedList = () => (
  <svg {...s}>
    <path d="M2 3.5h1.5v3" stroke="currentColor" strokeWidth="1" fill="none" />
    <path d="M2 9c0-.5.3-1 1-1s1 .5 1 1c0 .5-2 1.5-2 2.5h2.5" stroke="currentColor" strokeWidth="1" fill="none" />
    <line x1="7" y1="4" x2="14" y2="4" /><line x1="7" y1="8" x2="14" y2="8" /><line x1="7" y1="12" x2="14" y2="12" />
  </svg>
)
export const IconTaskList = () => (
  <svg {...s}>
    <rect x="1.5" y="2" width="4" height="4" rx="0.5" />
    <polyline points="2,9 3.5,11 5.5,7.5" strokeWidth="1.5" />
    <rect x="1.5" y="10.5" width="4" height="4" rx="0.5" />
    <line x1="7.5" y1="4" x2="14" y2="4" /><line x1="7.5" y1="9" x2="14" y2="9" /><line x1="7.5" y1="12.5" x2="14" y2="12.5" />
  </svg>
)
export const IconIndent = () => (
  <svg {...s}>
    <line x1="7" y1="3" x2="14" y2="3" /><line x1="7" y1="7" x2="14" y2="7" />
    <line x1="2" y1="11" x2="14" y2="11" /><line x1="2" y1="15" x2="14" y2="15" />
    <polyline points="2,3 4.5,5 2,7" fill="none" />
  </svg>
)
export const IconOutdent = () => (
  <svg {...s}>
    <line x1="7" y1="3" x2="14" y2="3" /><line x1="7" y1="7" x2="14" y2="7" />
    <line x1="2" y1="11" x2="14" y2="11" /><line x1="2" y1="15" x2="14" y2="15" />
    <polyline points="4.5,3 2,5 4.5,7" fill="none" />
  </svg>
)
export const IconLink = () => (
  <svg {...s}><path d="M7 9a3 3 0 0 0 4.24 0l2.12-2.12a3 3 0 0 0-4.24-4.24L8 3.76" /><path d="M9 7a3 3 0 0 0-4.24 0L2.64 9.12a3 3 0 0 0 4.24 4.24L8 12.24" /></svg>
)
export const IconImage = () => (
  <svg {...s}><rect x="1" y="2" width="14" height="12" rx="1" /><circle cx="5" cy="6" r="1.5" /><path d="M1 12l4-4 3 3 3-3 4 4" /></svg>
)
export const IconHorizontalRule = () => (
  <svg {...s} strokeWidth="2"><line x1="2" y1="8" x2="14" y2="8" /></svg>
)
export const IconBlockquote = () => (
  <svg {...s} strokeWidth="2"><line x1="2" y1="3" x2="2" y2="13" /><line x1="5" y1="4" x2="14" y2="4" strokeWidth="1.5" /><line x1="5" y1="8" x2="12" y2="8" strokeWidth="1.5" /><line x1="5" y1="12" x2="14" y2="12" strokeWidth="1.5" /></svg>
)
export const IconSearch = () => (
  <svg {...s}><circle cx="7" cy="7" r="4" /><line x1="10" y1="10" x2="14" y2="14" strokeWidth="2" /></svg>
)
export const IconCode = () => (
  <svg {...s} strokeWidth="2"><polyline points="4,4 1,8 4,12" /><polyline points="12,4 15,8 12,12" /><line x1="9" y1="2" x2="7" y2="14" strokeWidth="1.5" /></svg>
)
export const IconFullscreen = () => (
  <svg {...s}><polyline points="2,5 2,2 5,2" /><polyline points="11,2 14,2 14,5" /><polyline points="14,11 14,14 11,14" /><polyline points="5,14 2,14 2,11" /></svg>
)
export const IconSource = () => (
  <svg {...s}><polyline points="4,4 1,8 4,12" /><polyline points="12,4 15,8 12,12" /></svg>
)
export const IconTextColor = () => (
  <svg {...s} strokeWidth="2"><path d="M4 12L8 2l4 10" /><line x1="5.5" y1="9" x2="10.5" y2="9" /></svg>
)
export const IconBgColor = () => (
  <svg {...s}><rect x="1" y="12" width="14" height="3" fill="currentColor" stroke="none" /><path d="M4 10L8 2l4 8" strokeWidth="2" /></svg>
)
export const IconFields = () => (
  <svg {...s}><path d="M4 2C2.5 2 2 3 2 4s.5 2.5 1 3C2.5 7.5 2 8.5 2 10s.5 4 2 4" /><path d="M12 2c1.5 0 2 1 2 2s-.5 2.5-1 3c.5.5 1 1.5 1 3s-.5 4-2 4" /><circle cx="6" cy="8" r="1" fill="currentColor" stroke="none" /><circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" /><circle cx="10" cy="8" r="1" fill="currentColor" stroke="none" /></svg>
)
