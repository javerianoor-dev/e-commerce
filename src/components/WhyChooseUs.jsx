import { motion } from 'framer-motion'
import { Truck, ShieldCheck, RotateCcw, Sparkles } from 'lucide-react'
import Section from './Section.jsx'
import './WhyChooseUs.css'

const FEATURES = [
  { icon: Truck, title: 'Fast Delivery', description: 'Most orders arrive within 3–5 business days.' },
  { icon: ShieldCheck, title: 'Secure Payments', description: 'Every transaction is encrypted end to end.' },
  { icon: RotateCcw, title: 'Easy Returns', description: '30-day returns, no questions asked.' },
  { icon: Sparkles, title: 'Quality Products', description: 'Every item is checked before it ships.' },
]

function WhyChooseUs() {
  return (
    <Section eyebrow="Why NOVAURA" title="Why Choose Us">
      <div className="why-grid">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.title}
            className="why-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <feature.icon size={24} strokeWidth={1.5} />
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

export default WhyChooseUs
