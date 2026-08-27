import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import './Hero.css'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-aura" aria-hidden="true" />

      <motion.div
        className="hero-content container"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.span className="hero-eyebrow" variants={item}>
          Lifestyle, tuned by intelligence
        </motion.span>

        <motion.h1 className="hero-headline" variants={item}>
          Everyday objects,
          <br />
          <span className="hero-headline-accent">quietly upgraded.</span>
        </motion.h1>

        <motion.p className="hero-subcopy" variants={item}>
          NOVAURA curates tech, style, and home essentials shaped around how
          you actually live — fewer decisions, better defaults, things that
          just work.
        </motion.p>

        <motion.div className="hero-cta-row" variants={item}>
          <NavLink to="/shop" className="btn btn-primary">
            Shop Now
          </NavLink>
          <NavLink to="/shop" className="btn btn-secondary">
            Explore Categories
          </NavLink>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
