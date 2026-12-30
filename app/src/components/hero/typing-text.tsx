import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const phrases = [
  'Designing thoughtful experiences.',
  'Turning ideas into code.',
  'Making digital accessible.',
  'Always exploring. Always learning.',
]

export default function TypingText({ paused }: { paused: boolean }) {
  const reduced = useReducedMotion()
  const [position, setPosition] = useState({ phrase: 0, length: 0, deleting: false })
  const phrase = phrases[position.phrase]
  useEffect(() => {
    if (paused || reduced) return
    const complete = position.length === phrase.length
    const empty = position.length === 0
    const timer = window.setTimeout(() => {
      setPosition(current => {
        if (!current.deleting && complete) return { ...current, deleting: true }
        if (current.deleting && empty) return { phrase: (current.phrase + 1) % phrases.length, length: 0, deleting: false }
        return { ...current, length: current.length + (current.deleting ? -1 : 1) }
      })
    }, complete && !position.deleting ? 2200 : position.deleting ? 35 : 65)
    return () => window.clearTimeout(timer)
  }, [paused, reduced, position, phrase])
  return (
    <p className="hero-typing" aria-hidden="true">
      {paused || reduced ? phrases[0] : phrase.slice(0, position.length)}
      {!paused && !reduced && <span className="hero-typing-cursor" />}
    </p>
  )
}
