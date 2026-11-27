import React, { useState, useEffect, useRef, useCallback } from 'react'

const DEFAULT_CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?'

export function CipherReveal({
  text = '',
  as: Component = 'span',
  className = '',
  speed = 35,
  delay = 0,
  characters = DEFAULT_CHARACTERS,
  replayOnHover = true,
  trigger = 'view',
  onComplete,
  children
}) {
  const content = text || (typeof children === 'string' ? children : '')
  const [displayText, setDisplayText] = useState(content)
  const [isDecoded, setIsDecoded] = useState(false)
  const containerRef = useRef(null)
  const animRef = useRef(null)
  const hasTriggeredRef = useRef(false)

  const startScramble = useCallback(() => {
    if (!content) return
    setIsDecoded(false)

    let iteration = 0
    const charsLen = characters.length

    clearInterval(animRef.current)

    animRef.current = setInterval(() => {
      const revealedCount = Math.floor(iteration / 3)

      const scrambled = content
        .split('')
        .map((char, index) => {
          if (char === ' ' || char === '\n') return char
          if (index < revealedCount) {
            return content[index]
          }
          return characters[Math.floor(Math.random() * charsLen)]
        })
        .join('')

      setDisplayText(scrambled)
      iteration++

      if (revealedCount >= content.length) {
        clearInterval(animRef.current)
        setDisplayText(content)
        setIsDecoded(true)
        onComplete?.()
      }
    }, speed)
  }, [content, characters, speed, onComplete])

  useEffect(() => {
    if (trigger === 'mount') {
      const timer = setTimeout(startScramble, delay)
      return () => {
        clearTimeout(timer)
        clearInterval(animRef.current)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true
            setTimeout(startScramble, delay)
          }
        })
      },
      { threshold: 0.15 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => {
      observer.disconnect()
      clearInterval(animRef.current)
    }
  }, [trigger, delay, startScramble])

  const handleMouseEnter = () => {
    if (replayOnHover && isDecoded) {
      startScramble()
    }
  }

  return (
    <Component
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      className={`inline-block font-mono select-none will-change-contents ${className}`}
    >
      {displayText}
    </Component>
  )
}

export default CipherReveal
