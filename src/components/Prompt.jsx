import React from 'react'

export function Prompt({ command, directory = '~' }) {
  return (
    <p className="mb-[1.65rem] text-[.875rem] leading-normal text-muted" aria-hidden="true">
      <span className="text-accent">pedrolinux@V16</span>
      <span>:</span><span className="text-[#c6c5bc]">{directory}</span><span>$</span>
      {' '}<span className="text-ink">{command}</span>
    </p>
  )
}
