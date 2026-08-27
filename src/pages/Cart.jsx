import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/helpers.js'
import './Cart.css'

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    discount,
    deliveryFee,
    orderTotal,
    freeShippingThreshold,
  } = useCart()
  const navigate = useNavigate()
  const [couponInput, setCouponInput] = useState('')

  const amountToFreeShipping = Math.max(0, freeShippingThreshold - cartTotal)

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty container">
        <ShoppingBag size={40} strokeWidth={1.5} />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <NavLink to="/shop" className="btn btn-primary">Continue Shopping</NavLink>
      </div>
    )
  }

  return (
    <div className="cart-page container">
      <h1 className="cart-title">Your Cart</h1>

      {amountToFreeShipping > 0 && (
        <div className="cart-shipping-banner">
          Add {formatPrice(amountToFreeShipping)} more to get <strong>FREE SHIPPING</strong>
        </div>
      )}

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-info">
                <span className="cart-item-name">{item.name}</span>
                <span className="cart-item-price">{formatPrice(item.price)}</span>
              </div>

              <div className="cart-item-quantity">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={13} strokeWidth={2} />
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">
                  <Plus size={13} strokeWidth={2} />
                </button>
              </div>

              <span className="cart-item-total">{formatPrice(item.price * item.quantity)}</span>

              <button className="cart-item-remove" onClick={() => removeFromCart(item.id)} aria-label="Remove item">
                <Trash2 size={17} strokeWidth={1.75} />
              </button>
            </div>
          ))}

          <NavLink to="/shop" className="cart-continue-link">
            ← Continue Shopping
          </NavLink>
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>

          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          {appliedCoupon && (
            <div className="cart-summary-row cart-summary-discount">
              <span>Discount ({appliedCoupon.code})</span>
              <span>−{formatPrice(discount)}</span>
            </div>
          )}
          <div className="cart-summary-row">
            <span>Delivery Fee</span>
            <span>{deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}</span>
          </div>

          <div className="cart-coupon-row">
            <input
              type="text"
              placeholder="Coupon code"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
            />
            <button onClick={() => applyCoupon(couponInput)}>Apply</button>
          </div>

          <div className="cart-summary-total">
            <span>Total</span>
            <span>{formatPrice(orderTotal)}</span>
          </div>

          <button className="btn btn-primary cart-checkout-btn" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
