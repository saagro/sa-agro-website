import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Sourcing & Quality', path: '/sourcing-quality' },
  { name: 'Supply & Logistics', path: '/supply-logistics' },
  { name: 'About Us', path: '/about' },
]

const Header = () => {
  const [openPath, setOpenPath] = useState(null)
  const location = useLocation()
  const isOpen = openPath === location.pathname

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpenPath(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const renderNavLinks = (mobile = false) => navLinks.map((link) => (
    <NavLink
      key={link.path}
      to={link.path}
      end={link.path === '/'}
      onClick={mobile ? () => setOpenPath(null) : undefined}
      className={({ isActive }) => [
        'site-nav-link',
        mobile ? 'site-nav-link-mobile' : '',
        isActive ? 'site-nav-link-active' : '',
      ].filter(Boolean).join(' ')}
      aria-current={location.pathname === link.path ? 'page' : undefined}
    >
      {link.name}
    </NavLink>
  ))

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand-lockup" aria-label="SA AGRO NIG LTD home">
          <img className="brand-logo" src="/logo_emblem.png" alt="SA AGRO NIG LTD" />
        </Link>

        <nav className="desktop-navigation" aria-label="Main navigation">
          {renderNavLinks()}
          <NavLink to="/contact" className="button button-primary header-cta">
            Contact / Request a Quote <ArrowUpRight size={16} aria-hidden="true" />
          </NavLink>
        </nav>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setOpenPath(isOpen ? null : location.pathname)}
        >
          {isOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>

      <div id="mobile-navigation" className={`mobile-navigation${isOpen ? ' is-open' : ''}`} hidden={!isOpen}>
        <nav aria-label="Mobile navigation">
          {renderNavLinks(true)}
          <NavLink to="/contact" className="button button-primary mobile-contact-link" onClick={() => setOpenPath(null)}>
            Contact / Request a Quote <ArrowUpRight size={16} aria-hidden="true" />
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
