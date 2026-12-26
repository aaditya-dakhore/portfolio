import React, { useEffect, useRef, useState } from 'react'

const MASCOTS = ['tux', 'ferris', 'gnu', 'gopher']

const ANIMATION_TABLE = {
  STOP: [28, 28],
  WASH: [25, 28],
  SCRATCH: [26, 27],
  YAWN: [29, 29],
  SLEEP: [30, 31],
  AWAKE: [0, 0],
  U_MOVE: [1, 2],
  D_MOVE: [9, 10],
  L_MOVE: [13, 14],
  R_MOVE: [5, 6],
  UL_MOVE: [15, 16],
  UR_MOVE: [3, 4],
  DL_MOVE: [11, 12],
  DR_MOVE: [7, 8],
  U_CLAW: [17, 18],
  D_CLAW: [23, 24],
  L_CLAW: [21, 22],
  R_CLAW: [19, 20],
}

const SPRITE_SIZE = 48

export function TuxCardMascot({ containerRef }) {
  const [mascotIndex, setMascotIndex] = useState(0) // Default to tux (0)
  const [dialogText, setDialogText] = useState('')
  const [currentFrame, setCurrentFrame] = useState(28) // Default to frame 28 (standing)
  const currentMascot = MASCOTS[mascotIndex]

  const imgRef = useRef(null)
  const elementRef = useRef(null)
  const dialogTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (dialogTimerRef.current) clearTimeout(dialogTimerRef.current)
    }
  }, [])

  // Internal physics & state
  const stateRef = useRef({
    x: 60,
    y: 100,
    vx: 0,
    vy: 0,
    speed: 3.5,
    state: 'STOP',
    tickCount: 0,
    idleTicks: 0,
    targetX: 60,
    targetY: 100,
    isMouseOver: false,
    mouseInsideX: null,
    mouseInsideY: null,
    clawTicks: 0,
  })

  // Preload sprites for current mascot
  useEffect(() => {
    const preloaded = []
    for (let i = 0; i < 32; i++) {
      const img = new Image()
      const pad = String(i).padStart(2, '0')
      img.src = `/mascot/${currentMascot}/${pad}.png`
      preloaded.push(img)
    }
  }, [currentMascot])

  // Mouse move / enter / leave listener on container
  useEffect(() => {
    const container = containerRef?.current
    if (!container) return

    const handleMouseEnter = () => {
      const s = stateRef.current
      s.isMouseOver = true
      s.idleTicks = 0
      s.state = 'AWAKE'
      setCurrentFrame(0)
    }

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      const s = stateRef.current
      s.isMouseOver = true
      s.mouseInsideX = Math.max(10, Math.min(rect.width - SPRITE_SIZE - 10, e.clientX - rect.left - SPRITE_SIZE / 2))
      s.mouseInsideY = Math.max(10, Math.min(rect.height - SPRITE_SIZE - 10, e.clientY - rect.top - SPRITE_SIZE / 2))
      s.idleTicks = 0
    }

    const handleMouseLeave = () => {
      const s = stateRef.current
      s.isMouseOver = false
      s.mouseInsideX = null
      s.mouseInsideY = null
    }

    container.addEventListener('mouseenter', handleMouseEnter)
    container.addEventListener('mousemove', handleMouseMove)
    container.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      container.removeEventListener('mouseenter', handleMouseEnter)
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [containerRef])

  // Core Neko Physics Loop matching tux-pet-js logic
  useEffect(() => {
    let animId
    let lastTime = performance.now()
    let frameStep = 0

    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.0)
      lastTime = now

      const container = containerRef?.current
      if (!container) {
        animId = requestAnimationFrame(loop)
        return
      }

      const rect = container.getBoundingClientRect()
      const minX = 8
      const maxX = Math.max(minX, rect.width - SPRITE_SIZE - 8)
      const minY = 8
      const maxY = Math.max(minY, rect.height - SPRITE_SIZE - 8)

      const s = stateRef.current
      s.tickCount += dt

      // Wall claw cooldown
      if (s.clawTicks > 0) {
        s.clawTicks -= dt
        if (s.clawTicks <= 0) {
          s.state = 'STOP'
        }
      }

      // Determine Target
      if (s.isMouseOver && s.mouseInsideX !== null) {
        s.targetX = s.mouseInsideX
        s.targetY = s.mouseInsideY
      } else if (s.state === 'STOP' && s.idleTicks > 240 && Math.random() < 0.015) {
        // Random wandering inside the card
        s.targetX = minX + Math.random() * (maxX - minX)
        s.targetY = minY + Math.random() * (maxY - minY)
        s.state = 'R_MOVE'
      }

      const dx = s.targetX - s.x
      const dy = s.targetY - s.y
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist > 14 && s.clawTicks <= 0) {
        // Move towards target
        const speed = s.speed * dt
        s.vx = (dx / dist) * speed
        s.vy = (dy / dist) * speed

        s.x += s.vx
        s.y += s.vy
        s.idleTicks = 0

        // Determine 8-directional movement state
        const angle = Math.atan2(dy, dx) * (180 / Math.PI)
        if (angle >= -22.5 && angle < 22.5) s.state = 'R_MOVE'
        else if (angle >= 22.5 && angle < 67.5) s.state = 'DR_MOVE'
        else if (angle >= 67.5 && angle < 112.5) s.state = 'D_MOVE'
        else if (angle >= 112.5 && angle < 157.5) s.state = 'DL_MOVE'
        else if (angle >= -67.5 && angle < -22.5) s.state = 'UR_MOVE'
        else if (angle >= -112.5 && angle < -67.5) s.state = 'U_MOVE'
        else if (angle >= -157.5 && angle < -112.5) s.state = 'UL_MOVE'
        else s.state = 'L_MOVE'

        // Check boundaries & trigger authentic wall clawing animations
        if (s.x <= minX) {
          s.x = minX
          s.state = 'L_CLAW'
          s.clawTicks = 20
          s.targetX = minX + 50
        } else if (s.x >= maxX) {
          s.x = maxX
          s.state = 'R_CLAW'
          s.clawTicks = 20
          s.targetX = maxX - 50
        }

        if (s.y <= minY) {
          s.y = minY
          s.state = 'U_CLAW'
          s.clawTicks = 20
          s.targetY = minY + 50
        } else if (s.y >= maxY) {
          s.y = maxY
          s.state = 'D_CLAW'
          s.clawTicks = 20
          s.targetY = maxY - 50
        }
      } else if (s.clawTicks <= 0) {
        // Idle behavior tree (WASH -> SCRATCH -> YAWN -> SLEEP)
        s.idleTicks += dt
        if (s.idleTicks < 40) {
          s.state = 'STOP'
        } else if (s.idleTicks < 100) {
          s.state = 'WASH'
        } else if (s.idleTicks < 180) {
          s.state = 'SCRATCH'
        } else if (s.idleTicks < 260) {
          s.state = 'YAWN'
        } else {
          s.state = 'SLEEP'
        }
      }

      // Hard clamp bounds
      s.x = Math.max(minX, Math.min(maxX, s.x))
      s.y = Math.max(minY, Math.min(maxY, s.y))

      // Frame selection from ANIMATION_TABLE (only update React state on frame change)
      frameStep += 0.12 * dt
      const animFrames = ANIMATION_TABLE[s.state] || [28, 28]
      const frameIndex = animFrames[Math.floor(frameStep) % animFrames.length]
      setCurrentFrame((prev) => (prev === frameIndex ? prev : frameIndex))

      // Direct transform update
      if (elementRef.current) {
        elementRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`
      }

      animId = requestAnimationFrame(loop)
    }

    animId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(animId)
  }, [containerRef])

  const handleClick = (e) => {
    e.stopPropagation()
    // Cycle mascot on click
    const nextIdx = (mascotIndex + 1) % MASCOTS.length
    setMascotIndex(nextIdx)

    const nextMascotName = MASCOTS[nextIdx]
    const labels = {
      tux: '🐧 Tux the Penguin (Linux)',
      ferris: '🦀 Ferris the Crab (Rust)',
      gnu: '🦬 GNU Mascot (FSF)',
      gopher: '🐹 Go Gopher (Golang)',
    }

    setDialogText(labels[nextMascotName] || nextMascotName)
    stateRef.current.state = 'AWAKE'
    stateRef.current.idleTicks = 0

    if (dialogTimerRef.current) clearTimeout(dialogTimerRef.current)
    dialogTimerRef.current = setTimeout(() => {
      setDialogText('')
    }, 2400)
  }

  const paddedFrame = String(currentFrame).padStart(2, '0')
  const spriteSrc = `/mascot/${currentMascot}/${paddedFrame}.png`

  return (
    <div
      ref={elementRef}
      onClick={handleClick}
      className="absolute top-0 left-0 z-20 cursor-pointer select-none will-change-transform"
      style={{
        width: `${SPRITE_SIZE}px`,
        height: `${SPRITE_SIZE}px`,
        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.14))',
      }}
      title="Click to toggle mascot! Authentic tux-pet-js engine"
    >
      {/* Speech bubble indicator */}
      {dialogText && (
        <div
          className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded text-[10px] font-mono font-bold shadow-lg animate-bounce"
          style={{
            backgroundColor: 'var(--cobalt)',
            color: '#ffffff',
            border: '1px solid var(--cobalt-border)',
          }}
        >
          {dialogText}
        </div>
      )}

      {/* Authentic tux-pet-js Pixel Art Sprite */}
      <img
        ref={imgRef}
        src={spriteSrc}
        alt={`${currentMascot} mascot`}
        className="w-full h-full object-contain pointer-events-none"
        style={{
          imageRendering: 'pixelated',
        }}
      />
    </div>
  )
}

export default TuxCardMascot
