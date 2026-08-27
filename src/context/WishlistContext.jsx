import { createContext, useContext, useState, useEffect } from 'react'
import { useToast } from './ToastContext.jsx'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const { showToast } = useToast()
  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem('novaura_wishlist')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('novaura_wishlist', JSON.stringify(wishlistItems))
  }, [wishlistItems])

  function isWishlisted(productId) {
    return wishlistItems.some((item) => item.id === productId)
  }

  function toggleWishlist(product) {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id)
      if (exists) {
        showToast('Removed from wishlist')
        return prev.filter((item) => item.id !== product.id)
      }
      showToast('Added to wishlist')
      return [...prev, { id: product.id, name: product.name, image: product.image, price: product.price }]
    })
  }

  function removeFromWishlist(productId) {
    setWishlistItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const value = { wishlistItems, isWishlisted, toggleWishlist, removeFromWishlist }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider')
  return context
}
