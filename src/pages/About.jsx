import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'

const operatingPrinciples = [
  { title: 'Clear requirements', copy: 'Confirm product, quantity, destination and specifications before sourcing begins.' },
  { title: 'Supplier information', copy: 'Review available supplier-provided product and availability information.' },
  { title: 'Transparent terms', copy: 'Communicate quotation details and proposed commercial terms for agreement.' },
  { title: 'Coordinated supply', copy: 'Arrange fulfilment steps with relevant suppliers and third-party providers after agreement.' },
]

const About = () => (
  <div className="page-content">
    <section className="page-hero">
      <div className="site-container page-hero-inner">
        <p className="eyebrow">About SA AGRO NIG LTD</p>
        <h1>A Nigerian agricultural sourcing, trading and supply company.</h1>
        <p className="page-hero-lede">
          SA AGRO NIG LTD is a Nigerian agricultural sourcing, trading and supply company operating from Kwara State. Our business focuses on connecting agricultural producers, farmers, aggregators and commodity suppliers with commercial buyers seeking agricultural products.
        </p>
      </div>
    </section>

    <section className="content-section" aria-labelledby="company-overview-title">
      <div className="site-container about-overview-grid">
        <div className="about-overview-copy">
          <p className="eyebrow">Company overview</p>
          <h2 id="company-overview-title">Working from buyer requirements.</h2>
          <p>
            We help structure product enquiries around the details needed for a commercial discussion: the product, quantity, destination and specifications. From there, supplier information, quotation details and supply arrangements can be considered together.
          </p>
          <p>
            SA AGRO NIG LTD is based in Kwara State, Nigeria, and engages with domestic and international commercial buyers seeking agricultural products.
          </p>
          <Link className="text-link" to="/contact?type=rfq">
            Discuss a sourcing requirement <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="about-principles-panel">
          <p className="eyebrow">Operating principles</p>
          <ul>
            {operatingPrinciples.map((principle) => (
              <li key={principle.title}>
                <span className="principle-check"><Check size={15} aria-hidden="true" /></span>
                <span><strong>{principle.title}</strong>{principle.copy}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>

    <section className="content-section about-purpose-section" aria-labelledby="purpose-title">
      <div className="site-container">
        <p className="eyebrow">Purpose and direction</p>
        <h2 id="purpose-title" className="about-purpose-heading">Building a clear path between supply and demand.</h2>
        <div className="purpose-card-grid">
          <article className="purpose-card">
            <p className="purpose-card-label">Our mission</p>
            <h3>Connect agricultural supply with commercial demand.</h3>
            <p>Organise sourcing and supply discussions around stated buyer needs and transparent commercial terms.</p>
          </article>
          <article className="purpose-card">
            <p className="purpose-card-label">Our vision</p>
            <h3>Make agricultural trade easier to coordinate.</h3>
            <p>Build a dependable sourcing and trading business that supports clear communication between suppliers and buyers.</p>
          </article>
        </div>
      </div>
    </section>

    <section className="buyer-cta-section">
      <div className="site-container buyer-cta-panel">
        <div>
          <p className="eyebrow">Start a conversation</p>
          <h2>Tell us what you are looking to source.</h2>
          <p>Share the product and commercial details for an enquiry.</p>
        </div>
        <Link className="button button-primary" to="/contact">Contact SA AGRO <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  </div>
)

export default About
