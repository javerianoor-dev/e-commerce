import { useState } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { submitOrder } from '../services/googleSheets.js'
import { formatPrice, generateOrderId } from '../utils/helpers.js'
import './Checkout.css'

const PAYMENT_METHODS = [
  { id: 'cod', label: 'Cash on Delivery' },
  { id: 'card', label: 'Card Payment' },
  { id: 'online', label: 'Online Payment' },
]

const EMPTY_FORM = {
  fullName: '', email: '', phone: '', address: '', city: '', postalCode: '', country: '',
}

function Checkout() {
  const { cartItems, cartTotal, appliedCoupon, discount, deliveryFee, orderTotal, clearCart } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY_FORM)
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function validate() {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Enter a valid email'
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!form.address.trim()) newErrors.address = 'Address is required'
    if (!form.city.trim()) newErrors.city = 'City is required'
    if (!form.postalCode.trim()) newErrors.postalCode = 'Postal code is required'
    if (!form.country.trim()) newErrors.country = 'Country is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (cartItems.length === 0) {
      showToast('Your cart is empty', 'error')
      return
    }
    if (!validate()) {
      showToast('Please fix the highlighted fields', 'error')
      return
    }

    setSubmitting(true)
    const orderId = generateOrderId()

    const orderData = {
      orderId,
      date: new Date().toISOString(),
      customerName: form.fullName,
      email: form.email,
      phone: form.phone,
      address: form.address,
      city: form.city,
      postalCode: form.postalCode,
      country: form.country,
      products: cartItems.map((i) => i.name).join(', '),
      quantities: cartItems.map((i) => i.quantity).join(', '),
      subtotal: cartTotal.toFixed(2),
      discount: discount.toFixed(2),
      deliveryFee: deliveryFee.toFixed(2),
      total: orderTotal.toFixed(2),
      paymentMethod,
      orderStatus: 'Pending',
    }

    const result = await submitOrder(orderData)

    setSubmitting(false)

    if (!result.ok) {
      showToast('Could not submit your order. Please try again.', 'error')
      return
    }

    clearCart()
    navigate('/order-success', { state: { orderId, total: orderTotal, email: form.email } })
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty container">
        <h2>Your cart is empty</h2>
        <p>Add something to your cart before checking out.</p>
        <NavLink to="/shop" className="btn btn-primary">Go to Shop</NavLink>
      </div>
    )
  }

  return (
    <div className="checkout-page container">
      <h1 className="checkout-title">Checkout</h1>

      <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
        <div className="checkout-form">
          <h3>Shipping Details</h3>

          <div className="checkout-field">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              value={form.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              className={errors.fullName ? 'has-error' : ''}
            />
            {errors.fullName && <span className="checkout-error">{errors.fullName}</span>}
          </div>

          <div className="checkout-field-row">
            <div className="checkout-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className={errors.email ? 'has-error' : ''}
              />
              {errors.email && <span className="checkout-error">{errors.email}</span>}
            </div>
            <div className="checkout-field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className={errors.phone ? 'has-error' : ''}
              />
              {errors.phone && <span className="checkout-error">{errors.phone}</span>}
            </div>
          </div>

          <div className="checkout-field">
            <label htmlFor="address">Address</label>
            <input
              id="address"
              value={form.address}
              onChange={(e) => updateField('address', e.target.value)}
              className={errors.address ? 'has-error' : ''}
            />
            {errors.address && <span className="checkout-error">{errors.address}</span>}
          </div>

          <div className="checkout-field-row three">
            <div className="checkout-field">
              <label htmlFor="city">City</label>
              <input
                id="city"
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
                className={errors.city ? 'has-error' : ''}
              />
              {errors.city && <span className="checkout-error">{errors.city}</span>}
            </div>
            <div className="checkout-field">
              <label htmlFor="postalCode">Postal Code</label>
              <input
                id="postalCode"
                value={form.postalCode}
                onChange={(e) => updateField('postalCode', e.target.value)}
                className={errors.postalCode ? 'has-error' : ''}
              />
              {errors.postalCode && <span className="checkout-error">{errors.postalCode}</span>}
            </div>
            <div className="checkout-field">
              <label htmlFor="country">Country</label>
              <input
                id="country"
                value={form.country}
                onChange={(e) => updateField('country', e.target.value)}
                className={errors.country ? 'has-error' : ''}
              />
              {errors.country && <span className="checkout-error">{errors.country}</span>}
            </div>
          </div>

          <h3>Payment Method</h3>
          <div className="checkout-payment-options">
            {PAYMENT_METHODS.map((method) => (
              <label
                key={method.id}
                className={'checkout-payment-option' + (paymentMethod === method.id ? ' is-active' : '')}
              >
                <input
                  type="radio"
                  name="payment"
                  value={method.id}
                  checked={paymentMethod === method.id}
                  onChange={() => setPaymentMethod(method.id)}
                />
                {method.label}
              </label>
            ))}
          </div>
        </div>

        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="checkout-summary-items">
            {cartItems.map((item) => (
              <div key={item.id} className="checkout-summary-item">
                <img src={item.image} alt={item.name} />
                <div>
                  <span>{item.name}</span>
                  <span className="checkout-summary-item-qty">Qty {item.quantity}</span>
                </div>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="checkout-summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          {appliedCoupon && (
            <div className="checkout-summary-row">
              <span>Discount</span>
              <span>−{formatPrice(discount)}</span>
            </div>
          )}
          <div className="checkout-summary-row">
            <span>Delivery Fee</span>
            <span>{deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}</span>
          </div>
          <div className="checkout-summary-total">
            <span>Total</span>
            <span>{formatPrice(orderTotal)}</span>
          </div>

          <button type="submit" className="btn btn-primary checkout-submit-btn" disabled={submitting}>
            {submitting ? 'Placing Order…' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Checkout
