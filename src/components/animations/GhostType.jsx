import React, { useState, useEffect, useRef } from 'react'

export function GhostType({
  prefix = '',
  completions = [
    'Security Learner',
    'Low-Level Explorer',
    'Backend Engineer',
    'Builder of things that matter'
  ],
  className = '',
  ghostClassName = '',
  typeSpeed = 65,
  deleteSpeed = 35,
  holdDelay = 2200,
  cursorChar = '▋'
}) {
  const [completionIndex, setCompletionIndex] = useState(0)
  const [typedLength, setTypedLength] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const timerRef = useRef(null)

  const currentCompletion = completions[completionIndex] || ''

  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting) {
        // Typing forward
        if (typedLength < currentCompletion.length) {
          setTypedLength((prev) => prev + 1)
          timerRef.current = setTimeout(handleTyping, typeSpeed + Math.random() * 20)
        } else {
          // Completed full string, hold before deleting
          timerRef.current = setTimeout(() => {
            setIsDeleting(true)
          }, holdDelay)
        }
      } else {
        // Deleting backward
        if (typedLength > 0) {
          setTypedLength((prev) => prev - 1)
          timerRef.current = setTimeout(handleTyping, deleteSpeed)
        } else {
          // Finished deleting, move to next completion
          setIsDeleting(false)
          setCompletionIndex((prev) => (prev + 1) % completions.length)
        }
      }
    }

    timerRef.current = setTimeout(handleTyping, typeSpeed)

    return () => clearTimeout(timerRef.current)
  }, [typedLength, isDeleting, currentCompletion, completions.length, typeSpeed, deleteSpeed, holdDelay])

  const solidPart = currentCompletion.slice(0, typedLength)
  const ghostPart = isDeleting ? '' : currentCompletion.slice(typedLength)

  return (
    <span className={`inline-flex flex-wrap items-center font-mono ${className}`}>
      {prefix && <span className="mr-2 text-current">{prefix}</span>}

      {/* Solid typed text */}
      <span className="font-semibold" style={{ color: 'var(--cobalt)' }}>
        {solidPart}
      </span>

      {/* Blinking AI caret */}
      <span
        className="inline-block text-xs font-normal terminal-blink mx-0.5"
        style={{ color: 'var(--orange)' }}
      >
        {cursorChar}
      </span>

      {/* AI Ghost Completion Suggestion */}
      {ghostPart && (
        <span
          className={`select-none transition-opacity duration-200 ${ghostClassName}`}
          style={{
            color: 'var(--text-muted)',
            opacity: 0.38,
            fontStyle: 'italic',
          }}
          aria-hidden="true"
        >
          {ghostPart}
        </span>
      )}
    </span>
  )
}

export default GhostType
