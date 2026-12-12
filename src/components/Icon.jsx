import React from 'react'

const githubPath = 'M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.11.76-.24.76-.54v-2.1c-3.11.67-3.77-1.3-3.77-1.3-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.07-.68.07-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.27.95.1-.73.39-1.22.71-1.5-2.48-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.22 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.52.4.35.75 1.03.75 2.08v3.04c0 .3.2.66.77.54A11.2 11.2 0 0 0 12 .8Z'

const shapes = {
  terminal: <><rect x="2.5" y="4" width="19" height="16" rx="1.5" /><path d="m6.5 9 3 3-3 3m6 .5h4" /></>,
  github: <path fill="currentColor" stroke="none" d={githubPath} />,
  git: <><rect x="4.5" y="4.5" width="15" height="15" rx="1.5" transform="rotate(45 12 12)" /><path d="m8 6 8 8m-5-5v8" /><circle cx="11" cy="9" r="1" fill="currentColor" /><circle cx="11" cy="17" r="1" fill="currentColor" /><circle cx="16" cy="14" r="1" fill="currentColor" /></>,
  lua: <><circle cx="10" cy="14" r="6.6" fill="currentColor" stroke="none" /><circle cx="12.5" cy="11.5" r="2.3" fill="var(--icon-cutout, #1c1c1c)" stroke="none" /><circle cx="18.5" cy="5.5" r="2.5" fill="currentColor" stroke="none" /><circle cx="10" cy="14" r="9" strokeDasharray="1 3" opacity=".7" /></>,
  python: <><path d="M11.8 2.5c-4.7 0-5.2 1.5-5.2 3.2v2.4h6.2v1.1H4.9C3.3 9.2 2 10.7 2 13c0 2.4 1 3.8 2.9 3.8h2v-2.6a3 3 0 0 1 3-3h4.8c1.3 0 2.3-1 2.3-2.3V5.7c0-1.9-1.6-3.2-5.2-3.2Z" fill="currentColor" stroke="none" /><path d="M12.2 21.5c4.7 0 5.2-1.5 5.2-3.2v-2.4h-6.2v-1.1h7.9c1.6 0 2.9-1.5 2.9-3.8 0-2.4-1-3.8-2.9-3.8h-1v2.4a3 3 0 0 1-3 3H9.3C8 12.6 7 13.7 7 15v3.3c0 1.9 1.6 3.2 5.2 3.2Z" fill="currentColor" stroke="none" opacity=".68" /><path d="M9.4 5.3h.1m5 13.4h.1" stroke="var(--icon-cutout, #1c1c1c)" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7.5 11v5.5m0-9v.2m4 8.8V11m0 2a2 2 0 0 1 4 0v3.5" /></>,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="m3.5 7 8.5 6.5L20.5 7" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />,
  external: <path d="M7 17 17 7m-7 0h7v7" />,
  previous: <path d="m14.5 6-6 6 6 6" />,
  next: <path d="m9.5 6 6 6-6 6" />,
}

export function Icon({ name, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {shapes[name]}
    </svg>
  )
}
