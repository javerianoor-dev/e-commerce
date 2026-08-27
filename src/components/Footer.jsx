import { NavLink } from 'react-router-dom'
import { CATEGORIES } from '../data/products.js'
import Logo from './Logo.jsx'
import './Footer.css'

// lucide-react no longer ships brand/logo icons, so these are small
// inline SVGs kept local to the footer.
function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 2H22l-7.6 8.7L23.3 22h-7.1l-5.5-7.2L4.4 22H1.3l8.2-9.3L1 2h7.3l5 6.6L18.9 2Zm-1.2 18h1.7L7.1 4h-1.8l12.4 16Z" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-col footer-brand">
          <Logo className="footer-logo" size={30} />
          <p>Lifestyle essentials curated around how you actually live — fewer decisions, better defaults.</p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#" aria-label="Twitter"><TwitterIcon /></a>
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          {CATEGORIES.map((cat) => (
            <NavLink key={cat.id} to={`/shop?category=${cat.id}`}>{cat.name}</NavLink>
          ))}
        </div>

        <div className="footer-col">
          <h4>Customer Support</h4>
          <NavLink to="/contact">Contact Us</NavLink>
          <NavLink to="/cart">Track Order</NavLink>
          <span>Shipping & Returns</span>
          <span>FAQs</span>
        </div>
      </div>

      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} NOVAURA. All rights reserved.</span>
      </div>
    </footer>
  )
}

export default Footer
