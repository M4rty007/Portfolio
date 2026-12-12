import { useCallback, useLayoutEffect, useRef } from 'react'

export function useCarouselSlide(track, selection) {
  const pending = useRef(null)

  const prepareSlide = useCallback((step) => {
    const element = track.current
    if (!step || !element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      pending.current = null
      return
    }

    const positions = new Map()
    for (const card of element.children) {
      const rect = card.getBoundingClientRect()
      if (rect.width > 0) positions.set(card, rect.left)
    }
    pending.current = { positions, step }
  }, [track])

  useLayoutEffect(() => {
    const slide = pending.current
    pending.current = null
    if (!slide) return

    // Reposition the cards in the grid, then animate them from their earlier positions.
    const element = track.current
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0
    const shifts = []

    for (const card of element.children) {
      const rect = card.getBoundingClientRect()
      if (rect.width === 0) continue

      const before = slide.positions.get(card)
      const distance = before === undefined ? 0 : before - rect.left
      const enters = before === undefined || distance * slide.step < 0
      const from = enters ? slide.step * (rect.width + gap) : distance
      if (Math.abs(from) > 0.5) shifts.push({ card, from, enters })
    }

    const animations = shifts.map(({ card, from, enters }) => card.animate(
      [
        { transform: `translateX(${from}px)`, opacity: enters ? 0 : 1 },
        { transform: 'translateX(0)', opacity: 1 },
      ],
      { duration: 360, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)' },
    ))

    return () => animations.forEach((animation) => animation.cancel())
  }, [selection, track])

  return prepareSlide
}
