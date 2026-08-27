import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import './PromoBanner.css'

function PromoBanner() {
  return (
    <section className="promo-banner">
      <div className="container">
        <motion.div
          className="promo-banner-inner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="promo-banner-eyebrow">Limited Time</span>
          <h2>Upgrade Your Everyday</h2>
          <p>Save on the pieces that quietly make daily life easier.</p>
          <NavLink to="/shop" className="btn btn-primary">Shop the Edit</NavLink>
        </motion.div>
      </div>
    </section>
  )
}

export default PromoBanner
