import { useState } from 'react'
import { motion } from 'framer-motion'
import { useToast } from '../context/ToastContext.jsx'
import './Newsletter.css'

function Newsletter() {
  const [email, setEmail] = useState('')
  const { showToast } = useToast()

  function handleSubmit(e) {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast('Enter a valid email address', 'error')
      return
    }
    showToast('You are subscribed')
    setEmail('')
  }

  return (
    <section className="newsletter">
      <div className="container">
        <motion.div
          className="newsletter-inner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h2>Stay in the loop</h2>
            <p>New arrivals and early access to sales — no spam, unsubscribe anytime.</p>
          </div>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

export default Newsletter
