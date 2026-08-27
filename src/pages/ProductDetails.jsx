import { useState, useEffect } from 'react'
import { useParams, useNavigate, NavLink } from 'react-router-dom'
import { Star, Heart, Truck, ShieldCheck, Minus, Plus } from 'lucide-react'
import { getProductById, PRODUCTS } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Section from '../components/Section.jsx'
import { formatPrice, calculateDiscount } from '../utils/helpers.js'
import './ProductDetails.css'

// Realistic sample reviews — swapped for real review data from a backend later
const SAMPLE_REVIEWS = [
  { name: 'Amara O.', rating: 5, date: 'July 2026', review: 'Exactly as described. Build quality feels much more expensive than the price.' },
  { name: 'Daniel K.', rating: 4, date: 'June 2026', review: 'Really solid pick. Only reason it is not 5 stars is shipping took a bit longer than expected.' },
  { name: 'Priya M.', rating: 5, date: 'June 2026', review: 'Been using this daily for a month now, holding up great. Would buy again.' },
]

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  const [activeImage, setActiveImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('details')

  useEffect(() => {
    if (product) {
      setActiveImage(0)
      setSelectedVariant(product.variants[0] ?? null)
      setQuantity(1)
    }
    window.scrollTo(0, 0)

    // Track recently viewed products in localStorage
    if (product) {
      const saved = JSON.parse(localStorage.getItem('novaura_recently_viewed') || '[]')
      const updated = [product.id, ...saved.filter((pid) => pid !== product.id)].slice(0, 6)
      localStorage.setItem('novaura_recently_viewed', JSON.stringify(updated))
    }
  }, [id, product])

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <NavLink to="/shop" className="btn btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>
          Back to Shop
        </NavLink>
      </div>
    )
  }

  const hasDiscount = product.discountPrice != null
  const discountPercent = calculateDiscount(product.price, product.discountPrice)
  const wishlisted = isWishlisted(product.id)
  const recommendations = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  function handleAddToCart() {
    addToCart(product, quantity)
  }

  function handleBuyNow() {
    addToCart(product, quantity)
    navigate('/cart')
  }

  return (
    <div className="pdp container">
      <div className="pdp-main">
        <div className="pdp-gallery">
          <div className="pdp-main-image">
            <img src={product.images[activeImage]} alt={product.name} />
          </div>
          {product.images.length > 1 && (
            <div className="pdp-thumbnails">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  className={'pdp-thumbnail' + (i === activeImage ? ' is-active' : '')}
                  onClick={() => setActiveImage(i)}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <span className="pdp-category">{product.category.replace('-', ' ')}</span>
          <h1 className="pdp-name">{product.name}</h1>

          <div className="pdp-rating">
            <div className="pdp-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  strokeWidth={0}
                  fill={i < Math.round(product.rating) ? 'currentColor' : 'var(--color-border)'}
                />
              ))}
            </div>
            <span>{product.rating}</span>
            <span className="pdp-review-count">({product.reviewCount} reviews)</span>
          </div>

          <div className="pdp-price-row">
            <span className="pdp-price">{formatPrice(hasDiscount ? product.discountPrice : product.price)}</span>
            {hasDiscount && (
              <>
                <span className="pdp-price-original">{formatPrice(product.price)}</span>
                <span className="pdp-discount-badge">-{discountPercent}%</span>
              </>
            )}
          </div>

          <p className="pdp-description">{product.description}</p>

          {product.variants.length > 0 && (
            <div className="pdp-variants">
              <h4>Options</h4>
              <div className="pdp-variant-list">
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    className={'pdp-variant' + (variant === selectedVariant ? ' is-active' : '')}
                    onClick={() => setSelectedVariant(variant)}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pdp-quantity-row">
            <h4>Quantity</h4>
            <div className="pdp-quantity-selector">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus size={14} strokeWidth={2} />
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))} aria-label="Increase quantity">
                <Plus size={14} strokeWidth={2} />
              </button>
            </div>
            <span className="pdp-stock">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
          </div>

          <div className="pdp-cta-row">
            <button className="btn btn-secondary" onClick={handleAddToCart} disabled={product.stock === 0}>
              Add to Cart
            </button>
            <button className="btn btn-primary" onClick={handleBuyNow} disabled={product.stock === 0}>
              Buy Now
            </button>
            <button
              className={'pdp-wishlist-btn' + (wishlisted ? ' is-active' : '')}
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart size={18} strokeWidth={2} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="pdp-delivery-info">
            <div>
              <Truck size={18} strokeWidth={1.75} />
              <span>Free delivery on orders over $50 · Arrives in 3–5 business days</span>
            </div>
            <div>
              <ShieldCheck size={18} strokeWidth={1.75} />
              <span>Secure checkout · Easy 30-day returns</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pdp-tabs">
        <div className="pdp-tab-headers">
          <button
            className={'pdp-tab-header' + (activeTab === 'details' ? ' is-active' : '')}
            onClick={() => setActiveTab('details')}
          >
            Product Information
          </button>
          <button
            className={'pdp-tab-header' + (activeTab === 'reviews' ? ' is-active' : '')}
            onClick={() => setActiveTab('reviews')}
          >
            Customer Reviews
          </button>
        </div>

        {activeTab === 'details' ? (
          <dl className="pdp-detail-list">
            <div>
              <dt>Brand</dt>
              <dd>{product.brand}</dd>
            </div>
            {product.material && (
              <div>
                <dt>Material</dt>
                <dd>{product.material}</dd>
              </div>
            )}
            <div>
              <dt>Category</dt>
              <dd className="capitalize">{product.category.replace('-', ' ')}</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</dd>
            </div>
            <div>
              <dt>Warranty</dt>
              <dd>1-year limited warranty</dd>
            </div>
          </dl>
        ) : (
          <div className="pdp-reviews">
            {SAMPLE_REVIEWS.map((review) => (
              <div key={review.name} className="pdp-review">
                <div className="pdp-review-header">
                  <strong>{review.name}</strong>
                  <span className="pdp-review-date">{review.date}</span>
                </div>
                <div className="pdp-review-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} strokeWidth={0} fill={i < review.rating ? 'currentColor' : 'var(--color-border)'} />
                  ))}
                </div>
                <p>{review.review}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {recommendations.length > 0 && (
        <Section eyebrow="More to explore" title="You May Also Like">
          <div className="product-grid">
            {recommendations.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Section>
      )}
    </div>
  )
}

export default ProductDetails
