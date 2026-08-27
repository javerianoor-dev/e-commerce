import { createContext, useContext, useState, useEffect } from 'react'
import { useToast } from './ToastContext.jsx'

const CartContext = createContext(null)

const VALID_COUPONS = { NOVAURA10: 0.1, WELCOME15: 0.15 }
const FREE_SHIPPING_THRESHOLD = 50
const DELIVERY_FEE = 6.99

export function CartProvider({ children }) {
  const { showToast } = useToast()
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('novaura_cart')
    return saved ? JSON.parse(saved) : []
  })
  const [appliedCoupon, setAppliedCoupon] = useState(null)

  useEffect(() => {
    localStorage.setItem('novaura_cart', JSON.stringify(cartItems))
  }, [cartItems])

  function addToCart(product, quantity = 1) {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.discountPrice ?? product.price,
          quantity,
        },
      ]
    })
    showToast(`${product.name} added to cart`)
  }

  function removeFromCart(productId) {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
    showToast('Item removed from cart')
  }

  function updateQuantity(productId, quantity) {
    if (quantity < 1) return
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    )
  }

  function clearCart() {
    setCartItems([])
    setAppliedCoupon(null)
  }

  function applyCoupon(code) {
    const normalized = code.trim().toUpperCase()
    if (VALID_COUPONS[normalized]) {
      setAppliedCoupon({ code: normalized, rate: VALID_COUPONS[normalized] })
      showToast(`Coupon ${normalized} applied`)
      return true
    }
    showToast('Invalid coupon code', 'error')
    return false
  }

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const discount = appliedCoupon ? cartTotal * appliedCoupon.rate : 0
  const deliveryFee = cartTotal === 0 || cartTotal >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE
  const orderTotal = cartTotal - discount + deliveryFee

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
    appliedCoupon,
    applyCoupon,
    discount,
    deliveryFee,
    orderTotal,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
