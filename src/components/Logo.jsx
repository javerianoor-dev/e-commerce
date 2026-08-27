import { NavLink } from 'react-router-dom'
import './Logo.css'

// Single source of truth for the Novaura mark: an abstract "N" formed from
// two offset bars inside a soft orbit ring, rendered with the existing
// aura gradient. Reused in the navbar, footer, and any auth pages so the
// brand mark never drifts between places it appears.
function LogoMark({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="logo-mark"
    >
      <defs>
        <linearGradient id="novaura-mark-gradient" x1="2" y1="4" x2="30" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--aura-coral)" />
          <stop offset="0.55" stopColor="var(--aura-violet)" />
          <stop offset="1" stopColor="var(--aura-cyan)" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14.5" stroke="url(#novaura-mark-gradient)" strokeWidth="1.4" opacity="0.35" />
      <path
        d="M9 23V9.6a.6.6 0 0 1 1.02-.43L22 20.5"
        stroke="url(#novaura-mark-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="9.5" r="2.15" fill="url(#novaura-mark-gradient)" />
    </svg>
  )
}

function Logo({ size = 28, withText = true, className = '', onClick }) {
  return (
    <NavLink to="/" className={`logo-lockup ${className}`} onClick={onClick} aria-label="Novaura — go to homepage">
      <LogoMark size={size} />
      {withText && <span className="logo-wordmark">NOVAURA</span>}
    </NavLink>
  )
}

export default Logo
