export function formatPrice(value) {
  return `$${value.toFixed(2)}`
}

export function generateOrderId() {
  const stamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `NVA-${stamp}-${random}`
}

export function calculateDiscount(price, discountPrice) {
  if (discountPrice == null) return 0
  return Math.round(100 - (discountPrice / price) * 100)
}
