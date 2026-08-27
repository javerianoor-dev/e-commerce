import { useState, useEffect, useRef, useMemo } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Search, Heart, ShoppingBag, Menu, X, User } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { PRODUCTS } from '../data/products.js'
import Logo from './Logo.jsx'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { cartItems } = useCart()
  const { wishlistItems } = useWishlist()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const searchInputRef = useRef(null)
  const searchBarRef = useRef(null)

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const wishlistCount = wishlistItems.length

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Close the search bar on outside click or Escape
  useEffect(() => {
    if (!searchOpen) return
    function handleClick(e) {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target)) {
        setSearchOpen(false)
      }
    }
    function handleKey(e) {
      if (e.key === 'Escape') setSearchOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [searchOpen])

  const liveResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (q === '') return []
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags?.some((tag) => tag.toLowerCase().includes(q))
    ).slice(0, 5)
  }, [searchQuery])

  function runSearch(e) {
    e?.preventDefault()
    const q = searchQuery.trim()
    setSearchOpen(false)
    setSearchQuery('')
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop')
  }

  function goToProduct(id) {
    setSearchOpen(false)
    setSearchQuery('')
    navigate(`/product/${id}`)
  }

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <Logo className="navbar-logo" onClick={() => setMenuOpen(false)} />

        <nav className="navbar-links" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) => 'navbar-link' + (isActive ? ' is-active' : '')}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            className="navbar-icon-btn"
            aria-label="Search products"
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Search size={20} strokeWidth={1.75} />
          </button>

          <NavLink
            to={isAuthenticated ? '/account' : '/signin'}
            className="navbar-icon-btn"
            aria-label={isAuthenticated ? 'Your account' : 'Sign in'}
          >
            <User size={20} strokeWidth={1.75} fill={isAuthenticated ? 'currentColor' : 'none'} />
          </NavLink>

          <NavLink to="/wishlist" className="navbar-icon-btn" aria-label="View wishlist">
            <Heart size={20} strokeWidth={1.75} />
            {wishlistCount > 0 && <span className="navbar-badge">{wishlistCount}</span>}
          </NavLink>

          <NavLink to="/cart" className="navbar-icon-btn" aria-label="View cart">
            <ShoppingBag size={20} strokeWidth={1.75} />
            {cartCount > 0 && <span className="navbar-badge">{cartCount}</span>}
          </NavLink>

          <button
            className="navbar-icon-btn navbar-hamburger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="navbar-search-bar container" ref={searchBarRef}>
          <form className="navbar-search-form" onSubmit={runSearch}>
            <Search size={18} strokeWidth={1.75} />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search products, categories, tags..."
              autoFocus
              aria-label="Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="navbar-search-clear"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
              >
                <X size={16} strokeWidth={2} />
              </button>
            )}
          </form>

          {searchQuery.trim() && (
            <div className="navbar-search-results">
              {liveResults.length > 0 ? (
                <>
                  {liveResults.map((product) => (
                    <button
                      key={product.id}
                      className="navbar-search-result"
                      onClick={() => goToProduct(product.id)}
                    >
                      <img src={product.image} alt={product.name} loading="lazy" />
                      <div>
                        <span className="navbar-search-result-name">{product.name}</span>
                        <span className="navbar-search-result-price">
                          ${(product.discountPrice ?? product.price).toFixed(2)}
                        </span>
                      </div>
                    </button>
                  ))}
                  <button className="navbar-search-view-all" onClick={runSearch}>
                    View all results for "{searchQuery.trim()}"
                  </button>
                </>
              ) : (
                <p className="navbar-search-empty">No products found for "{searchQuery.trim()}"</p>
              )}
            </div>
          )}
        </div>
      )}

      <div className={'navbar-mobile-menu' + (menuOpen ? ' is-open' : '')}>
        <Logo className="navbar-mobile-logo" size={24} onClick={() => setMenuOpen(false)} />
        <nav aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className="navbar-mobile-link"
              onClick={() => setMenuOpen(false)}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to={isAuthenticated ? '/account' : '/signin'}
            className="navbar-mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {isAuthenticated ? 'My Account' : 'Sign In'}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
