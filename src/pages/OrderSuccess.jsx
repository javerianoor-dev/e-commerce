import { useLocation, Navigate, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { formatPrice } from '../utils/helpers.js'
import './OrderSuccess.css'

function OrderSuccess() {
  const location = useLocation()
  const { orderId, total, email } = location.state || {}

  // Guard against someone landing here directly without placing an order
  if (!orderId) {
    return <Navigate to="/shop" replace />
  }

  return (
    <div className="order-success container">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <CheckCircle2 size={56} strokeWidth={1.5} className="order-success-icon" />
        <h1>Order Placed</h1>
        <p>Thanks for shopping with NOVAURA — a confirmation has been sent to {email}.</p>

        <div className="order-success-card">
          <div>
            <span>Order Number</span>
            <strong>{orderId}</strong>
          </div>
          <div>
            <span>Total Paid</span>
            <strong>{formatPrice(total)}</strong>
          </div>
        </div>

        <div className="order-success-actions">
          <NavLink to="/shop" className="btn btn-primary">Continue Shopping</NavLink>
          <NavLink to="/" className="btn btn-secondary">Back to Home</NavLink>
        </div>
      </motion.div>
    </div>
  )
}

export default OrderSuccess
