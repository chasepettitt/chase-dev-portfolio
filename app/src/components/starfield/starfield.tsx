import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import './starfield.css'

const stars = Array.from({ length: 72 }, (_, i) => ({
  x: ((i * 137.508) % 100),
  y: ((i * 71.317) % 100),
  size: i % 9 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
  opacity: 0.18 + (i % 5) * 0.09,
}))

export default function Starfield() {
  const { scrollY } = useScroll()
  const reduced = useReducedMotion()
  const slow = useTransform(scrollY, value => -(value * 0.045 % 240))
  const fast = useTransform(scrollY, value => -(value * 0.085 % 240))
  return (
    <div className="starfield" aria-hidden="true">
      {[0, 1].map(layer => (
        <motion.div className="starfield-layer" key={layer} style={{ y: reduced ? 0 : layer === 0 ? slow : fast }}>
          {stars.filter((_, i) => i % 2 === layer).map((star, i) => (
            <span key={i} style={{ left: star.x + '%', top: star.y + '%', width: star.size, height: star.size, opacity: star.opacity }} />
          ))}
        </motion.div>
      ))}
    </div>
  )
}
