import React, { useEffect, useRef, useState } from 'react'
import { usePortfolio } from '../contexts/PortfolioContext'
import { technologies } from '../content'
import { SectionHeading } from '../components/SectionHeading'
import { Icon } from '../components/Icon'
import { Button } from '../components/Button'
import { useCarouselSlide } from '../hooks/useCarouselSlide'

const carouselInterval = 4000
const manualCarouselInterval = 3000

const carouselArrow = 'w-[2.65rem] p-0 disabled:cursor-default disabled:opacity-45'

export function TechnologiesPage() {
  const { language, t } = usePortfolio()
  const carousel = useRef(null)
  const track = useRef(null)
  const count = technologies.length
  const [selection, setSelection] = useState(() => ({
    index: Math.max(0, technologies.findIndex(({ name }) => name === 'Linux')),
    manual: false,
  }))
  const [autoplay] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [inView, setInView] = useState(false)
  const selected = selection.index
  const firstOffset = -Math.min(2, Math.floor((count - 1) / 2))
  const offsets = Array.from({ length: Math.min(count, 5) }, (_, index) => firstOffset + index)
  const activeItem = technologies[selected]
  const canRotate = autoplay && inView && count > 1
  const prepareSlide = useCarouselSlide(track, selection)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.5)
    }, { threshold: 0.5 })

    observer.observe(carousel.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!canRotate) return

    const interval = window.setInterval(() => {
      if (document.hidden) return
      prepareSlide(1)
      setSelection({ index: (selection.index + 1) % count, manual: false })
    }, selection.manual ? manualCarouselInterval : carouselInterval)

    return () => window.clearInterval(interval)
  }, [canRotate, selection, count, prepareSlide])

  function step(by) {
    prepareSlide(by)
    setSelection((current) => ({ index: (current.index + by + count) % count, manual: true }))
  }

  function handleArrowKeys(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
    if (track.current.contains(event.target)) {
      requestAnimationFrame(() => track.current?.querySelector('[aria-pressed="true"]')?.focus())
    }
  }

  return (
    <div>
      <SectionHeading id="technologies-heading">{t.stack}</SectionHeading>
      <div ref={carousel} onKeyDown={handleArrowKeys}>
        <div className="mx-auto grid max-w-176 items-end gap-x-[clamp(.5rem,1.8vw,1.35rem)] overflow-clip [overflow-clip-margin:7px]
          grid-cols-[repeat(2,minmax(0,1fr))_minmax(0,1.32fr)_repeat(2,minmax(0,1fr))]
          compact:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)]" ref={track}>
          {offsets.map((offset) => {
            const index = (selected + offset + count) % count
            const item = technologies[index]

            return (
              <button type="button" key={item.name}
                className={`technology-card ${Math.abs(offset) === 2 ? 'compact:hidden' : ''}`}
                style={{ '--position': offset }} aria-pressed={offset === 0}
                onClick={() => {
                  prepareSlide(offset)
                  setSelection({ index, manual: true })
                }}>
                <Icon name={item.icon} size={32} />
                <span>{item.name}</span>
              </button>
            )
          })}
        </div>
        <div className="mt-7 flex items-center justify-center gap-4">
          <Button className={carouselArrow} aria-label={t.previous} disabled={count < 2} onClick={() => step(-1)}>
            <Icon name="previous" />
          </Button>
          <p className="text-[.875rem] text-muted" aria-live={canRotate && !selection.manual ? 'off' : 'polite'}>
            <span className="sr-only">{activeItem.name}. </span>
            {String(selected + 1).padStart(2, '0')} <span className="text-[#85867e]">/</span> {String(count).padStart(2, '0')}
          </p>
          <Button className={carouselArrow} aria-label={t.next} disabled={count < 2} onClick={() => step(1)}>
            <Icon name="next" />
          </Button>
        </div>
        <p className="mt-[.9rem] text-center text-[.875rem] text-muted">{activeItem.category[language]}</p>
      </div>
    </div>
  )
}
