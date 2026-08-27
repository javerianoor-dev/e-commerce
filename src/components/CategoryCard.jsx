import { NavLink } from 'react-router-dom'
import './CategoryCard.css'

// Small curated set of thumbnail images per category — swapped for real
// category imagery later; keyed by category id.
const CATEGORY_IMAGES = {
  electronics: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80',
  fashion: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80',
  beauty: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80',
  'home-living': 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500&q=80',
  sports: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80',
}

function CategoryCard({ category }) {
  return (
    <NavLink to={`/shop?category=${category.id}`} className="category-card">
      <div className="category-card-image">
        <img src={CATEGORY_IMAGES[category.id]} alt={category.name} loading="lazy" />
      </div>
      <span className="category-card-name">{category.name}</span>
    </NavLink>
  )
}

export default CategoryCard
