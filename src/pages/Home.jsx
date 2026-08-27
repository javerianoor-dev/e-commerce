import Hero from '../components/Hero.jsx'
import Section from '../components/Section.jsx'
import CategoryCard from '../components/CategoryCard.jsx'
import ProductCard from '../components/ProductCard.jsx'
import PromoBanner from '../components/PromoBanner.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { CATEGORIES, getTrendingProducts, getBestSellers } from '../data/products.js'
import './Home.css'

function Home() {
  const trending = getTrendingProducts()
  const bestSellers = getBestSellers()

  return (
    <div>
      <Hero />

      <Section eyebrow="Browse" title="Featured Categories">
        <div className="category-grid">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Section>

      <Section eyebrow="Right now" title="Trending Products">
        <div className="product-grid">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Section>

      <PromoBanner />

      <Section eyebrow="Loved by customers" title="Best Sellers">
        <div className="product-grid">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Section>

      <WhyChooseUs />
      <Newsletter />
    </div>
  )
}

export default Home
