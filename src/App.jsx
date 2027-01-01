import React, { useEffect, useRef } from 'react'
import { BrowserRouter as Router, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import About from './pages/About'
import Catalog from './pages/Catalog'
import Contact from './pages/Contact'
import Home from './pages/Home'
import PrivacyPolicy from './pages/PrivacyPolicy'
import SourcingQuality from './pages/SourcingQuality'
import SupplyLogistics from './pages/SupplyLogistics'
import TermsOfService from './pages/TermsOfService'

const routeMetadata = {
  '/': {
    title: 'SA AGRO NIG LTD | Agricultural Sourcing, Trading & Supply',
    description: 'SA AGRO NIG LTD connects agricultural producers and commodity suppliers with commercial buyers through sourcing, trading and coordinated supply from Kwara State, Nigeria.',
  },
  '/products': {
    title: 'Agricultural Products | SA AGRO NIG LTD',
    description: 'Explore eleven agricultural products for sourcing enquiries. Availability, specifications and commercial terms are confirmed on enquiry.',
  },
  '/sourcing-quality': {
    title: 'Sourcing & Quality | SA AGRO NIG LTD',
    description: 'See how SA AGRO NIG LTD reviews buyer requirements and supplier-provided product information for agricultural sourcing enquiries.',
  },
  '/supply-logistics': {
    title: 'Supply & Logistics | SA AGRO NIG LTD',
    description: 'Learn how SA AGRO NIG LTD coordinates supplier fulfilment and third-party logistics arrangements for agricultural supply.',
  },
  '/about': {
    title: 'About Us | SA AGRO NIG LTD',
    description: 'Learn about SA AGRO NIG LTD, an agricultural sourcing, trading and supply company operating from Kwara State, Nigeria.',
  },
  '/contact': {
    title: 'Contact / Request a Quote | SA AGRO NIG LTD',
    description: 'Contact SA AGRO NIG LTD about a product, supplier, administrative or quotation enquiry.',
  },
  '/privacy': {
    title: 'Privacy Policy | SA AGRO NIG LTD',
    description: 'How the SA AGRO NIG LTD website handles contact links and email-draft enquiries.',
  },
  '/terms': {
    title: 'Terms of Service | SA AGRO NIG LTD',
    description: 'Website and enquiry terms for SA AGRO NIG LTD.',
  },
}

function RouteEffects() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    const metadata = routeMetadata[pathname] || {
      title: 'SA AGRO NIG LTD | Agricultural Sourcing, Trading & Supply',
      description: routeMetadata['/'].description,
    }

    document.title = metadata.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', metadata.description)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', metadata.title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', metadata.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${window.location.origin}${pathname}`)

    if (previousPath.current === pathname) return

    previousPath.current = pathname
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [pathname])

  return null
}

function ContactRoute() {
  const location = useLocation()
  return <Contact key={location.search} />
}

function NotFound() {
  return (
    <section className="site-container not-found-page" aria-labelledby="not-found-title">
      <p className="eyebrow">Page not found</p>
      <h1 id="not-found-title">We couldn’t find that page.</h1>
      <p>Try the home page or browse the product catalogue.</p>
      <div className="not-found-actions">
        <Link className="button button-primary" to="/">Go to home</Link>
        <Link className="button button-secondary" to="/products">Browse products</Link>
      </div>
    </section>
  )
}

function DocumentRequestNotice() {
  return (
    <section className="site-container not-found-page" aria-labelledby="document-request-title">
      <p className="eyebrow">Invoice request</p>
      <h1 id="document-request-title">Request a pro forma invoice.</h1>
      <p>Invoices are prepared for individual enquiries. Contact the sales team to request one.</p>
      <div className="not-found-actions">
        <a className="button button-primary" href="mailto:sales@saagro.com.ng?cc=admin%40saagro.com.ng">Email sales</a>
        <Link className="button button-secondary" to="/contact">Contact SA AGRO</Link>
      </div>
    </section>
  )
}

function App() {
  return (
    <Router>
      <div id="top" className="site-shell min-h-screen flex flex-col font-primary">
        <RouteEffects />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content" className="site-main flex-grow" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Catalog />} />
            <Route path="/catalog" element={<Navigate to="/products" replace />} />
            <Route path="/sourcing-quality" element={<SourcingQuality />} />
            <Route path="/supply-logistics" element={<SupplyLogistics />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactRoute />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/consulting" element={<Navigate to="/sourcing-quality" replace />} />
            <Route path="/partnerships" element={<Navigate to="/supply-logistics" replace />} />
            <Route path="/proforma_invoice.html" element={<DocumentRequestNotice />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
