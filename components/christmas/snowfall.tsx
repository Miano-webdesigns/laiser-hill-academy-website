'use client'

import { useEffect, useRef, useState } from 'react'

const SNOW_PREFERENCE_KEY = 'laiser-hill-christmas-snow'
const DESKTOP_FLAKE_COUNT = 40
const MOBILE_FLAKE_COUNT = 15

type Flake = {
  x: number
  y: number
  radius: number
  speed: number
  drift: number
  sway: number
  phase: number
  alpha: number
}

function createFlake(width: number, height: number, scattered = true): Flake {
  const radius = 1 + Math.random() * 1.9
  return {
    x: Math.random() * width,
    y: scattered ? Math.random() * height : -radius * 2,
    radius,
    speed: 0.28 + Math.random() * 0.62,
    drift: 5 + Math.random() * 14,
    sway: 0.004 + Math.random() * 0.008,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + Math.random() * 0.45,
  }
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [snowEnabled, setSnowEnabled] = useState(true)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotionPreference = () => setReducedMotion(media.matches)
    syncMotionPreference()
    media.addEventListener('change', syncMotionPreference)

    try {
      setSnowEnabled(window.localStorage.getItem(SNOW_PREFERENCE_KEY) !== 'off')
    } catch {
      // Default to snow on when storage is unavailable.
    }
    setReady(true)

    return () => media.removeEventListener('change', syncMotionPreference)
  }, [])

  const snowActive = snowEnabled && !reducedMotion

  useEffect(() => {
    if (!ready || !snowActive) return
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const snowCanvas = canvas
    const ctx = context

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let flakes = createFlakes(width, height)
    let animationFrame = 0
    let previous = performance.now()

    function sizeCanvas() {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      snowCanvas.style.width = `${width}px`
      snowCanvas.style.height = `${height}px`
      snowCanvas.width = Math.floor(width * dpr)
      snowCanvas.height = Math.floor(height * dpr)
      flakes = createFlakes(width, height)
    }

    function draw(now: number) {
      const elapsed = Math.min(now - previous, 48) / 16.667
      previous = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      for (const flake of flakes) {
        flake.y += flake.speed * elapsed
        flake.phase += flake.sway * elapsed
        if (flake.y > height + flake.radius * 2) {
          const next = createFlake(width, height, false)
          flake.x = Math.random() * width
          flake.y = -next.radius * 2
          flake.radius = next.radius
          flake.speed = next.speed
          flake.drift = next.drift
          flake.sway = next.sway
          flake.phase = Math.random() * Math.PI * 2
          flake.alpha = next.alpha
        }

        const x = flake.x + Math.sin(flake.phase) * flake.drift
        ctx.beginPath()
        ctx.arc(x, flake.y, flake.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`
        ctx.fill()
        ctx.strokeStyle = `rgba(158, 194, 203, ${flake.alpha * 0.38})`
        ctx.lineWidth = 0.7
        ctx.stroke()
      }

      animationFrame = requestAnimationFrame(draw)
    }

    sizeCanvas()
    window.addEventListener('resize', sizeCanvas, { passive: true })
    animationFrame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', sizeCanvas)
    }
  }, [ready, snowActive])

  function toggleSnow() {
    setSnowEnabled((current) => {
      const next = !current
      try {
        window.localStorage.setItem(SNOW_PREFERENCE_KEY, next ? 'on' : 'off')
      } catch {
        // The toggle still works for this page view when storage is unavailable.
      }
      return next
    })
  }

  const toggleText = reducedMotion || snowActive ? 'Snow off' : 'Snow on'
  const toggleLabel = reducedMotion
    ? 'Snowfall disabled for reduced motion'
    : snowActive
      ? 'Turn snow off'
      : 'Turn snow on'

  return (
    <>
      {snowActive && <canvas ref={canvasRef} className="xmas-snow" data-christmas aria-hidden="true" />}
      <button
        type="button"
        className="xmas-snow-toggle"
        data-christmas
        onClick={toggleSnow}
        disabled={reducedMotion}
        aria-pressed={snowActive}
        aria-label={toggleLabel}
      >
        <span aria-hidden="true">❄</span> {toggleText}
      </button>
    </>
  )
}

function createFlakes(width: number, height: number) {
  const count = width < 768 ? MOBILE_FLAKE_COUNT : DESKTOP_FLAKE_COUNT
  return Array.from({ length: count }, () => createFlake(width, height))
}
