import React from 'react'
import { Link } from 'react-router-dom'

export function Button({ to, href, className = '', ...props }) {
  const styles = `terminal-button ${className}`

  if (to) return <Link to={to} className={styles} {...props} />
  if (href) return <a href={href} className={styles} {...props} />
  return <button type="button" className={styles} {...props} />
}
