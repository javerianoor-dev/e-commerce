import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'
import './ScrollUtilities.css'

// Combines the top scroll-progress bar and the floating back-to-top
// button since both derive from the same scroll listener.
function ScrollUtilities() {
  const [progress, setProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
      setShowBackToTop(scrollTop > 600)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <button
        className={'back-to-top' + (showBackToTop ? ' is-visible' : '')}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={18} strokeWidth={2} />
      </button>
    </>
  )
}

export default ScrollUtilities
