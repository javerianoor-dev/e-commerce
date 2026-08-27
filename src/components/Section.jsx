import { motion } from 'framer-motion'
import './Section.css'

// Shared section wrapper: consistent heading style + a fade/slide-up
// animation that triggers once when the section scrolls into view.
function Section({ eyebrow, title, children, className = '' }) {
  return (
    <section className={'section ' + className}>
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
          <h2 className="section-title">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  )
}

export default Section
