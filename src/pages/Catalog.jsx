import { useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import products from '../data/products'

const Catalog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(() => ['All', ...new Set(products.map((product) => product.category))], [])
  const filteredProducts = products.filter((product) => {
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(searchTerm.trim().toLowerCase())
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="page-content">
      <section className="page-hero">
        <div className="site-container page-hero-inner">
          <p className="eyebrow">Agricultural products</p>
          <h1>Product sourcing shaped around your requirements.</h1>
          <p className="page-hero-lede">
            Explore the products SA AGRO NIG LTD can source and coordinate for commercial enquiries. Availability, specifications, quantities and delivery arrangements are confirmed for each requirement.
          </p>
          <Link className="button button-primary" to="/contact?type=rfq">
            Request a Quote <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="content-section catalog-section" aria-labelledby="catalog-products-title">
        <div className="site-container">
          <div className="catalog-toolbar">
            <div>
              <p className="eyebrow">11 approved products</p>
              <h2 id="catalog-products-title">Browse the catalogue</h2>
            </div>
            <label className="catalog-search">
              <span className="sr-only">Search products</span>
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search products"
              />
            </label>
          </div>

          <div className="catalog-filters" role="group" aria-label="Filter products by category">
            {categories.map((category) => (
              <button
                className={`filter-chip${selectedCategory === category ? ' is-selected' : ''}`}
                type="button"
                key={category}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="catalog-results-count" aria-live="polite">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>

          {filteredProducts.length ? (
            <div className="product-grid catalog-product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.slug}>
                  {product.image ? <img className="product-card-image" src={product.image} alt={product.imageAlt} loading="lazy" /> : <div className="product-card-image product-card-image-missing" role="img" aria-label={`${product.name} product photo not supplied`}><span>Photo pending</span></div>}
                  <div className="product-card-body">
                    <p className="product-category">{product.category}</p>
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <p className="product-availability">Availability confirmed on enquiry.</p>
                    <Link className="product-card-link" to={`/contact?type=rfq&product=${product.slug}`}>
                      Request a quote for {product.name} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="catalog-empty-state" role="status">
              <h3>No matching products</h3>
              <p>Try another product name or category.</p>
              <button type="button" className="button button-secondary" onClick={() => { setSearchTerm(''); setSelectedCategory('All') }}>
                Clear filters
              </button>
            </div>
          )}

          <p className="product-range-note catalog-note">
            Availability is confirmed on enquiry. Product specifications, quantities, pricing and delivery terms are discussed before any supply arrangement.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Catalog
