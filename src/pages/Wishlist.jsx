import { NavLink } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/helpers.js'
import './Wishlist.css'

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty container">
        <Heart size={40} strokeWidth={1.5} />
        <h2>Your wishlist is empty</h2>
        <p>Save items you love for later.</p>
        <NavLink to="/shop" className="btn btn-primary">Browse Products</NavLink>
      </div>
    )
  }

  return (
    <div className="wishlist-page container">
      <h1>Your Wishlist</h1>
      <div className="wishlist-grid">
        {wishlistItems.map((item) => (
          <div className="wishlist-card" key={item.id}>
            <NavLink to={`/product/${item.id}`}>
              <img src={item.image} alt={item.name} />
            </NavLink>
            <div className="wishlist-card-body">
              <span>{item.name}</span>
              <span className="wishlist-card-price">{formatPrice(item.price)}</span>
            </div>
            <div className="wishlist-card-actions">
              <button
                className="btn btn-secondary"
                onClick={() => addToCart({ ...item, discountPrice: null, price: item.price })}
              >
                <ShoppingBag size={14} strokeWidth={2} /> Add to Cart
              </button>
              <button className="wishlist-remove" onClick={() => removeFromWishlist(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist
