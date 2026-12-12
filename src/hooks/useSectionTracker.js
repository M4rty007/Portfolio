import { useEffect, useState } from 'react'

export function useSectionTracker(main, initialId) {
  const [activeId, setActiveId] = useState(initialId)

  useEffect(() => {
    const sections = Array.from(main.current.children)
    let frame

    function updateLocation() {
      frame = undefined
      const midpoint = window.innerHeight / 2
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= midpoint)
      setActiveId(current?.id ?? sections[0].id)
    }

    function scheduleUpdate() {
      if (frame === undefined) frame = window.requestAnimationFrame(updateLocation)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    for (const section of sections) observer.observe(section)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    updateLocation()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [main])

  return activeId
}
