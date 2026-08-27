import { Navigate, NavLink } from 'react-router-dom'
import { User, Heart, ShoppingBag, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import './Account.css'

function Account() {
  const { user, isAuthenticated, logout } = useAuth()
  const { wishlistItems } = useWishlist()
  const { cartItems } = useCart()

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace state={{ from: '/account' }} />
  }

  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className="account-page container">
      <div className="account-header">
        <div className="account-avatar">{initials}</div>
        <div>
          <h1 className="account-name">{user.name}</h1>
          <p className="account-email">{user.email}</p>
        </div>
      </div>

      <div className="account-grid">
        <NavLink to="/wishlist" className="account-tile">
          <Heart size={22} strokeWidth={1.75} />
          <div>
            <span className="account-tile-title">Wishlist</span>
            <span className="account-tile-count">{wishlistItems.length} items</span>
          </div>
        </NavLink>

        <NavLink to="/cart" className="account-tile">
          <ShoppingBag size={22} strokeWidth={1.75} />
          <div>
            <span className="account-tile-title">Cart</span>
            <span className="account-tile-count">{cartItems.length} items</span>
          </div>
        </NavLink>

        <NavLink to="/shop" className="account-tile">
          <User size={22} strokeWidth={1.75} />
          <div>
            <span className="account-tile-title">Continue Shopping</span>
            <span className="account-tile-count">Browse the shop</span>
          </div>
        </NavLink>

        <button className="account-tile account-logout" onClick={logout}>
          <LogOut size={22} strokeWidth={1.75} />
          <div>
            <span className="account-tile-title">Sign Out</span>
            <span className="account-tile-count">End your session</span>
          </div>
        </button>
      </div>
    </div>
  )
}

export default Account
