import React, { useEffect, useRef, useState } from 'react'

export function TuxCardMascot({ containerRef }) {
  const mascotRef = useRef(null)
  const posRef = useRef({
    x: 80,
    y: 120,
    vx: 1.2,
    vy: 0.9,
    facing: 1, // 1 for right, -1 for left
    waddle: 0,
    isHopping: false,
    hopProgress: 0,
  })

  const [dialogText, setDialogText] = useState('')
  const [clickCount, setClickCount] = useState(0)

  useEffect(() => {
    let animId
    let lastTime = performance.now()
    let waddleStep = 0

    const updatePhysics = (time) => {
      const dt = Math.min((time - lastTime) / 16.667, 2.0)
      lastTime = time

      const container = containerRef?.current
      if (!container) {
        animId = requestAnimationFrame(updatePhysics)
        return
      }

      const rect = container.getBoundingClientRect()
      const mascotWidth = 46
      const mascotHeight = 52
      const minX = 12
      const maxX = Math.max(minX, rect.width - mascotWidth - 12)
      const minY = 12
      const maxY = Math.max(minY, rect.height - mascotHeight - 12)

      const p = posRef.current

      // Update position
      p.x += p.vx * dt
      p.y += p.vy * dt

      // Boundary check X
      if (p.x <= minX) {
        p.x = minX
        p.vx = Math.abs(p.vx)
        p.facing = 1
      } else if (p.x >= maxX) {
        p.x = maxX
        p.vx = -Math.abs(p.vx)
        p.facing = -1
      }

      // Boundary check Y
      if (p.y <= minY) {
        p.y = minY
        p.vy = Math.abs(p.vy)
      } else if (p.y >= maxY) {
        p.y = maxY
        p.vy = -Math.abs(p.vy)
      }

      // Waddle oscillation
      waddleStep += 0.15 * dt
      p.waddle = Math.sin(waddleStep) * 8

      // Hop physics if clicked
      let hopOffsetY = 0
      if (p.isHopping) {
        p.hopProgress += 0.08 * dt
        if (p.hopProgress >= Math.PI) {
          p.isHopping = false
          p.hopProgress = 0
        } else {
          hopOffsetY = -Math.sin(p.hopProgress) * 22
        }
      }

      // Apply to DOM directly for 60fps smoothness without React re-render overhead
      if (mascotRef.current) {
        const currentY = p.y + hopOffsetY
        mascotRef.current.style.transform = `translate3d(${p.x}px, ${currentY}px, 0) scaleX(${p.facing}) rotate(${p.waddle}deg)`
      }

      animId = requestAnimationFrame(updatePhysics)
    }

    animId = requestAnimationFrame(updatePhysics)

    return () => cancelAnimationFrame(animId)
  }, [containerRef])

  const handleClick = (e) => {
    e.stopPropagation()
    const p = posRef.current
    p.isHopping = true
    p.hopProgress = 0
    // Change velocity randomly
    p.vx = (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 0.8)
    p.facing = p.vx > 0 ? 1 : -1

    const quotes = [
      '🐧 tux-pet-js!',
      'waddle waddle...',
      'chmod +x tux',
      'I live in this card!',
      'physics bounds: OK'
    ]
    setDialogText(quotes[clickCount % quotes.length])
    setClickCount((prev) => prev + 1)

    setTimeout(() => {
      setDialogText('')
    }, 2200)
  }

  return (
    <div
      ref={mascotRef}
      onClick={handleClick}
      className="absolute top-0 left-0 z-20 cursor-pointer select-none will-change-transform"
      style={{
        width: '46px',
        height: '52px',
        filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.18))',
      }}
      title="Click me! Tux Desktop Mascot"
    >
      {/* Speech bubble if clicked */}
      {dialogText && (
        <div
          className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded text-[10px] font-mono font-bold shadow-md animate-bounce"
          style={{
            backgroundColor: 'var(--cobalt)',
            color: '#ffffff',
            border: '1px solid var(--cobalt-border)',
            transform: 'scaleX(1)', // Keep text readable even when mascot is flipped
          }}
        >
          {dialogText}
        </div>
      )}

      {/* High-quality Tux Mascot Vector */}
      <svg
        width="46"
        height="52"
        viewBox="0 0 100 115"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Feet */}
        <ellipse cx="32" cy="106" rx="16" ry="7" fill="#F59E0B" />
        <ellipse cx="68" cy="106" rx="16" ry="7" fill="#F59E0B" />

        {/* Outer Body / Head */}
        <path
          d="M50 4C30 4 22 22 22 46C22 62 12 76 12 90C12 104 28 108 50 108C72 108 88 104 88 90C88 76 78 62 78 46C78 22 70 4 50 4Z"
          fill="#1E293B"
        />

        {/* Flippers */}
        <path
          d="M18 52C8 60 4 72 8 82C10 86 16 84 18 78C20 72 22 62 24 56L18 52Z"
          fill="#0F172A"
        />
        <path
          d="M82 52C92 60 96 72 92 82C90 86 84 84 82 78C80 72 78 62 76 56L82 52Z"
          fill="#0F172A"
        />

        {/* White Belly */}
        <ellipse cx="50" cy="72" rx="26" ry="30" fill="#F8FAFC" />

        {/* Eyes White */}
        <ellipse cx="40" cy="34" rx="8" ry="11" fill="#FFFFFF" />
        <ellipse cx="60" cy="34" rx="8" ry="11" fill="#FFFFFF" />

        {/* Pupils */}
        <circle cx="43" cy="34" r="4.5" fill="#0F172A" />
        <circle cx="63" cy="34" r="4.5" fill="#0F172A" />
        <circle cx="44.5" cy="32.5" r="1.5" fill="#FFFFFF" />
        <circle cx="64.5" cy="32.5" r="1.5" fill="#FFFFFF" />

        {/* Beak */}
        <path
          d="M38 46C38 46 50 54 62 46C62 52 56 60 50 60C44 60 38 52 38 46Z"
          fill="#F59E0B"
        />
      </svg>
    </div>
  )
}

export default TuxCardMascot
