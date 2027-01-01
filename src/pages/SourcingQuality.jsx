import { ArrowRight, ClipboardList, FileSearch, MessageCircle, PackageCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const processSteps = [
  {
    icon: <ClipboardList size={21} aria-hidden="true" />,
    title: 'Buyer shares the requirement',
    copy: 'Provide the product, quantity, destination and specifications needed for the enquiry.',
  },
  {
    icon: <FileSearch size={21} aria-hidden="true" />,
    title: 'Potential suppliers are identified',
    copy: 'SA AGRO identifies potential farmers, aggregators or commodity suppliers for the stated requirement.',
  },
  {
    icon: <PackageCheck size={21} aria-hidden="true" />,
    title: 'Supplier information is reviewed',
    copy: 'Available supplier information and product details are reviewed against the request.',
  },
  {
    icon: <MessageCircle size={21} aria-hidden="true" />,
    title: 'Quotation and terms are communicated',
    copy: 'The buyer receives the available commercial quotation and proposed terms for consideration.',
  },
  {
    icon: <ArrowRight size={21} aria-hidden="true" />,
    title: 'Supply is coordinated after agreement',
    copy: 'Next steps are coordinated with relevant suppliers and service providers once terms are agreed.',
  },
]

const specificationAreas = [
  'Moisture content',
  'Foreign matter and impurities',
  'Product variety and condition',
  'Packaging arrangements',
  'Sampling and inspection information',
  'Other agreed buyer specifications',
]

const SourcingQuality = () => (
  <div className="page-content">
    <section className="page-hero">
      <div className="site-container page-hero-inner">
        <p className="eyebrow">Sourcing &amp; Quality</p>
        <h1>Sourcing with Clear Requirements and Commercial Accountability.</h1>
        <p className="page-hero-lede">
          A structured enquiry helps us identify relevant suppliers, review the available product information and communicate proposed commercial terms.
        </p>
        <Link className="button button-primary" to="/contact?type=rfq">
          Share Your Requirements <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>

    <section className="content-section" aria-labelledby="sourcing-process-title">
      <div className="site-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Our process</p>
            <h2 id="sourcing-process-title">Five steps from enquiry to coordination</h2>
          </div>
          <p>Product, availability and commercial details are confirmed on a transaction basis.</p>
        </div>
        <ol className="sourcing-process-list">
          {processSteps.map((step, index) => (
            <li className="sourcing-process-card" key={step.title}>
              <span className="sourcing-process-number">0{index + 1}</span>
              <span className="sourcing-process-icon">{step.icon}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="content-section quality-section" aria-labelledby="quality-policy-title">
      <div className="site-container quality-panel">
        <div className="quality-intro">
          <p className="eyebrow">Product information</p>
          <h2 id="quality-policy-title">Supplier information is reviewed against agreed specifications.</h2>
          <p>
            SA AGRO relies on supplier-provided product specifications and inspection information. The details available vary by product and supplier and are discussed with the buyer before commercial terms are agreed.
          </p>
        </div>
        <div className="specification-list-wrap">
          <h3>Information may cover</h3>
          <ul className="specification-list">
            {specificationAreas.map((area) => <li key={area}>{area}</li>)}
          </ul>
          <p>Any sampling or inspection approach is discussed and agreed for the individual transaction.</p>
        </div>
      </div>
    </section>

    <section className="buyer-cta-section">
      <div className="site-container buyer-cta-panel">
        <div>
          <p className="eyebrow">For commercial buyers</p>
          <h2>Start with your product specifications.</h2>
          <p>Tell us the product, quantity, destination and information you need from a supplier.</p>
        </div>
        <Link className="button button-primary" to="/contact?type=rfq">Request a Quote <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  </div>
)

export default SourcingQuality
