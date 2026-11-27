import React, { useState } from 'react'

export function LetterSwap3D({
  text = '',
  className = '',
  swapColor = 'var(--orange)',
  staggerDelay = 0.025,
  direction = 'top' // 'top' | 'bottom'
}) {
  const [isHovered, setIsHovered] = useState(false)
  const letters = text.split('')

  return (
    <span
      className={`inline-flex flex-wrap cursor-pointer select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: '1000px' }}
    >
      {letters.map((char, index) => {
        if (char === ' ') {
          return <span key={index} className="inline-block w-[0.25em]">&nbsp;</span>
        }

        const isRotated = isHovered
        const rotateAngle = direction === 'top' ? -90 : 90
        const delay = `${index * staggerDelay}s`

        return (
          <span
            key={index}
            className="relative inline-block overflow-hidden"
            style={{
              height: '1.05em',
              lineHeight: '1.05em',
              verticalAlign: 'bottom',
            }}
          >
            <span
              className="inline-block transition-transform duration-350 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: '50% 50% -0.5em',
                transform: isRotated ? `rotateX(${rotateAngle}deg)` : 'rotateX(0deg)',
                transitionDelay: delay,
              }}
            >
              {/* Front Face (Original Letter) */}
              <span className="inline-block text-current">
                {char}
              </span>

              {/* 3D Flip Face (Swapped Accent Letter) */}
              <span
                className="absolute left-0 top-0 inline-block font-black"
                style={{
                  color: swapColor,
                  transformOrigin: '50% 50% -0.5em',
                  transform: direction === 'top' ? 'rotateX(90deg)' : 'rotateX(-90deg)',
                }}
              >
                {char}
              </span>
            </span>
          </span>
        )
      })}
    </span>
  )
}

export default LetterSwap3D
