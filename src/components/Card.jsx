import React from 'react'
import { Link } from 'react-router-dom'

export function Card({ to, className = '', ...props }) {
  const styles = `rounded-[3px] border border-line-strong bg-panel p-[clamp(1.25rem,3vw,2.5rem)] ${className}`

  if (to) return <Link to={to} className={`${styles} hover:border-accent`} {...props} />
  return <article className={styles} {...props} />
}
