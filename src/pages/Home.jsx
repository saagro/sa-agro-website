import { ArrowRight, ClipboardList, Handshake, Sprout, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import products from '../data/products'

const businessActivities = [
  {
    icon: <Sprout size={23} aria-hidden="true" />,
    title: 'Agricultural Sourcing',
    description: 'Identify and coordinate with farmers, aggregators and commodity suppliers to source agricultural products according to buyer requirements.',
    link: '/sourcing-quality',
    linkText: 'How sourcing works',
  },
  {
    icon: <Handshake size={23} aria-hidden="true" />,
    title: 'Commodity Trading',
    description: 'Facilitate commercial transactions by coordinating product specifications, quantities, pricing and agreed trading terms.',
    link: '/contact?type=rfq',
    linkText: 'Discuss a requirement',
  },
  {
    icon: <Truck size={23} aria-hidden="true" />,
    title: 'Agricultural Supply',
    description: 'Coordinate order fulfilment, packaging, transportation and delivery arrangements through relevant suppliers and third-party logistics providers.',
    link: '/supply-logistics',
    linkText: 'See supply coordination',
  },
]

const processSteps = [
  'Share the product, quantity, destination and specifications.',
  'Potential supplier options and their information are reviewed.',
  'A quotation and proposed commercial terms are communicated.',
  'Supply arrangements are coordinated after agreement.',
]

const Home = () => (
  <div className="page-content">
    <section className="home-hero">
      <div className="site-container home-hero-grid">
        <div className="home-hero-copy">
          <p className="eyebrow">Agricultural Sourcing, Trading &amp; Supply</p>
          <h1>Connecting Agricultural Producers to Commercial Markets</h1>
          <p className="home-hero-lede">
            SA AGRO NIG LTD is an agricultural sourcing, trading and supply company based in Kwara State, Nigeria. We connect commercial buyers with agricultural producers, aggregators and commodity suppliers, coordinating sourcing and supply according to buyer requirements, product specifications, quantities and delivery arrangements.
          </p>
          <div className="home-hero-actions">
            <Link className="button button-primary" to="/contact?type=rfq">
              Request a Quote <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="button button-secondary" to="/products">
              Explore Our Products
            </Link>
          </div>
          <p className="home-location-note"><span aria-hidden="true">●</span> Operating from Kwara State, Nigeria</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-visual-sun" />
          <div className="hero-field hero-field-back" />
          <div className="hero-field hero-field-front" />
          <div className="hero-grain-stem hero-grain-stem-one"><span /><span /><span /><span /></div>
          <div className="hero-grain-stem hero-grain-stem-two"><span /><span /><span /><span /></div>
          <div className="hero-visual-caption">
            <Sprout size={20} aria-hidden="true" />
            <span>Source to supply, coordinated with clear requirements</span>
          </div>
        </div>
      </div>
    </section>

    <section className="content-section home-activities" aria-labelledby="activities-title">
      <div className="site-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="activities-title">Practical coordination for agricultural trade</h2>
          </div>
          <p>Our role is to organise sourcing and supply around the needs agreed by buyers and suppliers.</p>
        </div>
        <div className="business-card-grid">
          {businessActivities.map((activity) => (
            <article className="business-card" key={activity.title}>
              <div className="business-card-icon">{activity.icon}</div>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
              <Link to={activity.link} className="text-link">
                {activity.linkText} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="content-section products-preview-section" aria-labelledby="products-preview-title">
      <div className="site-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Product range</p>
            <h2 id="products-preview-title">Agricultural products for buyer enquiries</h2>
          </div>
          <Link to="/products" className="text-link section-heading-link">
            View all products <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="product-grid product-grid-preview">
          {products.map((product) => (
            <article className="product-card" key={product.slug}>
              <Link className="product-card-image-link" to={`/contact?type=rfq&product=${product.slug}`} aria-label={`Request a quote for ${product.name}`}>
                {product.image ? <img className="product-card-image" src={product.image} alt={product.imageAlt} loading="lazy" /> : <div className="product-card-image product-card-image-missing" role="img" aria-label={`${product.name} product photo not supplied`}><span>Photo pending</span></div>}
              </Link>
              <div className="product-card-body">
                <p className="product-category">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="product-availability">Availability confirmed on enquiry.</p>
                <Link className="product-card-link" to={`/contact?type=rfq&product=${product.slug}`}>
                  Request a quote <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="product-range-note">Product information and availability are confirmed for each enquiry. No fixed prices or stock status are published here.</p>
      </div>
    </section>

    <section className="content-section process-section" aria-labelledby="process-title">
      <div className="site-container process-panel">
        <div className="process-intro">
          <p className="eyebrow">A clear enquiry path</p>
          <h2 id="process-title">From buyer requirement to agreed supply</h2>
          <p>Share the details that matter to your purchase. Supplier information and commercial terms are reviewed before arrangements are made.</p>
          <Link to="/sourcing-quality" className="text-link">
            Explore the sourcing process <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <ol className="process-steps">
          {processSteps.map((step, index) => (
            <li key={step}>
              <span className="process-step-number">{String(index + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="buyer-cta-section">
      <div className="site-container buyer-cta-panel">
        <div className="buyer-cta-icon"><ClipboardList size={24} aria-hidden="true" /></div>
        <div>
          <p className="eyebrow">For buyers and suppliers</p>
          <h2>Start with the product and requirements.</h2>
          <p>Tell us what you need, how much, where it is going and which specifications matter.</p>
        </div>
        <Link className="button button-primary" to="/contact?type=rfq">
          Request a Quote <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  </div>
)

export default Home
