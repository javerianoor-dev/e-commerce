import { NavLink } from 'react-router-dom'
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import './ProductCard.css'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  const hasDiscount = product.discountPrice != null
  const discountPercent = hasDiscount
    ? Math.round(100 - (product.discountPrice / product.price) * 100)
    : 0
  const wishlisted = isWishlisted(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product)
  }

  return (
    <NavLink to={`/product/${product.id}`} className="product-card">
      <div className="product-card-media">
        <img src={product.image} alt={product.name} loading="lazy" />

        {hasDiscount && <span className="product-card-discount">-{discountPercent}%</span>}

        <button
          className={'product-card-wishlist' + (wishlisted ? ' is-active' : '')}
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={16} strokeWidth={2} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        <div className="product-card-hover-actions">
          <button className="product-card-action" onClick={handleAddToCart}>
            <ShoppingBag size={15} strokeWidth={2} />
            Add to Cart
          </button>
          <button className="product-card-icon-action" aria-label="Quick view" onClick={(e) => e.preventDefault()}>
            <Eye size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="product-card-body">
        <span className="product-card-category">{product.category.replace('-', ' ')}</span>
        <h3 className="product-card-name">{product.name}</h3>

        <div className="product-card-rating">
          <Star size={13} strokeWidth={0} fill="currentColor" />
          <span>{product.rating}</span>
          <span className="product-card-review-count">({product.reviewCount})</span>
        </div>

        <div className="product-card-price-row">
          <span className="product-card-price">
            ${(hasDiscount ? product.discountPrice : product.price).toFixed(2)}
          </span>
          {hasDiscount && <span className="product-card-price-original">${product.price.toFixed(2)}</span>}
        </div>
      </div>
    </NavLink>
  )
}

export default ProductCard
