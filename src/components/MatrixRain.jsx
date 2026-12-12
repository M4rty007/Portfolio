import React, { useEffect, useRef } from 'react'

const glyphs = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz<>[]{}+-=/:;|#$%&@'
const modes = ['green', 'alternate', 'green', 'white', 'green', 'alternate', 'white']
const colors = { green: '#69e58c', white: '#eef4ee' }
const rowHeight = 19
const frameInterval = 1000 / 24

function randomBetween(min, max) {
  return min + Math.random() * (max - min)
}

function makeStream(column, columnWidth, rowCount, firstFrame = false) {
  return {
    x: (column + 0.5) * columnWidth,
    head: firstFrame ? randomBetween(-rowCount * 0.45, rowCount) : randomBetween(-22, -1),
    speed: randomBetween(2.8, 6.4),
    length: Math.floor(randomBetween(7, 19)),
    brightness: randomBetween(0.23, 0.49),
    mode: modes[column % modes.length],
    phase: Math.floor(randomBetween(0, 4)),
    characters: Array.from({ length: rowCount }, () => glyphs[Math.floor(Math.random() * glyphs.length)]),
  }
}

export function MatrixRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    if (!context) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let streams = []
    let width = 0
    let height = 0
    let pixelRatio = 0
    let rowCount = 0
    let columnWidth = 0
    let frame
    let lastDraw = 0

    function draw() {
      context.clearRect(0, 0, width, height)

      for (const stream of streams) {
        const headRow = Math.floor(stream.head)
        const start = Math.max(0, headRow - stream.length + 1)
        const end = Math.min(headRow, rowCount - 1)
        const colorStep = Math.floor(stream.head / 5) + stream.phase

        for (let row = start; row <= end; row++) {
          const position = (headRow - row) / stream.length
          const color = stream.mode === 'alternate'
            ? ((row + colorStep) & 3) < 2 ? 'green' : 'white'
            : stream.mode

          context.fillStyle = colors[color]
          context.globalAlpha = stream.brightness * (1 - position) ** 1.7
          context.fillText(stream.characters[row], stream.x, (row + 0.5) * rowHeight)
        }
      }

      context.globalAlpha = 1
    }

    function resize() {
      const nextWidth = canvas.clientWidth
      const nextHeight = canvas.clientHeight
      const nextRatio = Math.min(window.devicePixelRatio || 1, 2)
      if (width === nextWidth && height === nextHeight && pixelRatio === nextRatio) return

      width = nextWidth
      height = nextHeight
      pixelRatio = nextRatio
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.font = '14px "JetBrainsMono Nerd Font Mono", monospace'
      context.textAlign = 'center'
      context.textBaseline = 'middle'

      rowCount = Math.ceil(height / rowHeight)
      const columnCount = Math.min(92, Math.max(1, Math.floor(width / 23)))
      columnWidth = width / columnCount
      streams = Array.from({ length: columnCount }, (_, column) => makeStream(column, columnWidth, rowCount, true))
      draw()
    }

    function animate(now) {
      const elapsed = now - lastDraw

      if (elapsed >= frameInterval) {
        const seconds = Math.min(elapsed, 100) / 1000
        lastDraw = now
        for (let column = 0; column < streams.length; column++) {
          const stream = streams[column]
          stream.head += stream.speed * seconds
          if (stream.head - stream.length >= rowCount) {
            streams[column] = makeStream(column, columnWidth, rowCount)
          }
        }
        draw()
      }

      frame = window.requestAnimationFrame(animate)
    }

    function syncMotion() {
      window.cancelAnimationFrame(frame)
      if (motion.matches || document.hidden) return

      lastDraw = performance.now()
      frame = window.requestAnimationFrame(animate)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    syncMotion()
    motion.addEventListener('change', syncMotion)
    document.addEventListener('visibilitychange', syncMotion)
    document.fonts.ready.then(() => {
      if (canvas.isConnected) draw()
    })

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      motion.removeEventListener('change', syncMotion)
      document.removeEventListener('visibilitychange', syncMotion)
    }
  }, [])

  return <canvas ref={canvasRef} className="matrix-rain" aria-hidden="true" />
}
