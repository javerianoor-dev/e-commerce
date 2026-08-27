import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import { PRODUCTS, CATEGORIES } from '../data/products.js'
import './Shop.css'

const PAGE_SIZE = 8
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
]

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'

  const [query, setQuery] = useState(searchParams.get('search') || '')
  const [maxPrice, setMaxPrice] = useState(350)
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState('featured')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [filtersOpen, setFiltersOpen] = useState(false)

  // If the navbar search (or any link) navigates here with ?search=..., pick
  // it up even when Shop is already mounted (SPA navigation doesn't remount).
  useEffect(() => {
    const urlQuery = searchParams.get('search') || ''
    setQuery(urlQuery)
    setVisibleCount(PAGE_SIZE)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.get('search')])

  function setCategory(categoryId) {
    setVisibleCount(PAGE_SIZE)
    if (categoryId === 'all') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', categoryId)
    }
    setSearchParams(searchParams)
  }

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory
      const q = query.trim().toLowerCase()
      const matchesQuery =
        q === '' ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.tags?.some((tag) => tag.toLowerCase().includes(q))
      const matchesPrice = (p.discountPrice ?? p.price) <= maxPrice
      const matchesRating = p.rating >= minRating
      return matchesCategory && matchesQuery && matchesPrice && matchesRating
    })

    switch (sortBy) {
      case 'price-asc':
        list = [...list].sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price))
        break
      case 'price-desc':
        list = [...list].sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price))
        break
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        list = [...list].sort((a, b) => b.id.localeCompare(a.id))
        break
      default:
        break
    }

    return list
  }, [activeCategory, query, maxPrice, minRating, sortBy])

  const visibleProducts = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  function resetFilters() {
    setQuery('')
    setMaxPrice(350)
    setMinRating(0)
    searchParams.delete('search')
    setCategory('all')
  }

  return (
    <div className="shop-page container">
      <div className="shop-header">
        <h1 className="shop-title">Shop</h1>
        <p className="shop-subtitle">{filtered.length} products</p>
      </div>

      <div className="shop-toolbar">
        <div className="shop-search-wrap">
          <input
            type="text"
            className="shop-search"
            placeholder="Search products..."
            value={query}
            onChange={(e) => {
              const value = e.target.value
              setQuery(value)
              setVisibleCount(PAGE_SIZE)
              if (value) {
                searchParams.set('search', value)
              } else {
                searchParams.delete('search')
              }
              setSearchParams(searchParams, { replace: true })
            }}
          />
          {query && (
            <button
              type="button"
              className="shop-search-clear"
              aria-label="Clear search"
              onClick={() => {
                setQuery('')
                searchParams.delete('search')
                setSearchParams(searchParams, { replace: true })
              }}
            >
              <X size={14} strokeWidth={2} />
            </button>
          )}
        </div>

        <select
          className="shop-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <button className="shop-filter-toggle" onClick={() => setFiltersOpen((o) => !o)}>
          <SlidersHorizontal size={16} strokeWidth={2} />
          Filters
        </button>
      </div>

      <div className="shop-layout">
        <aside className={'shop-filters' + (filtersOpen ? ' is-open' : '')}>
          <div className="shop-filters-header">
            <span>Filters</span>
            <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
              <X size={18} strokeWidth={2} />
            </button>
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            <button
              className={'filter-pill' + (activeCategory === 'all' ? ' is-active' : '')}
              onClick={() => setCategory('all')}
            >
              All
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={'filter-pill' + (activeCategory === cat.id ? ' is-active' : '')}
                onClick={() => setCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <h4>Max Price: ${maxPrice}</h4>
            <input
              type="range"
              min="20"
              max="350"
              step="10"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value))
                setVisibleCount(PAGE_SIZE)
              }}
            />
          </div>

          <div className="filter-group">
            <h4>Minimum Rating</h4>
            {[0, 4, 4.5].map((rating) => (
              <button
                key={rating}
                className={'filter-pill' + (minRating === rating ? ' is-active' : '')}
                onClick={() => {
                  setMinRating(rating)
                  setVisibleCount(PAGE_SIZE)
                }}
              >
                {rating === 0 ? 'Any' : `${rating}+ stars`}
              </button>
            ))}
          </div>

          <button className="shop-filters-reset" onClick={resetFilters}>
            Reset filters
          </button>
        </aside>

        <div className="shop-results">
          {visibleProducts.length === 0 ? (
            <div className="shop-empty">
              <p>No products found.</p>
              <span>Try adjusting your search or filters.</span>
            </div>
          ) : (
            <>
              <div className="product-grid">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {hasMore && (
                <button
                  className="shop-load-more"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                >
                  Load More
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Shop
