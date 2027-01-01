import { ArrowRight, ClipboardCheck, Package, Route, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'

const coordinationSteps = [
  { icon: <Package size={21} aria-hidden="true" />, title: 'Supplier availability', copy: 'Confirm the supplier and product information relevant to the agreed order.' },
  { icon: <ClipboardCheck size={21} aria-hidden="true" />, title: 'Packaging arrangements', copy: 'Agree packaging details with the relevant supplier before fulfilment.' },
  { icon: <Truck size={21} aria-hidden="true" />, title: 'Collection and loading', copy: 'Coordinate collection and loading arrangements with the supplier and service providers.' },
  { icon: <Route size={21} aria-hidden="true" />, title: 'Transportation and delivery', copy: 'Coordinate transport options and delivery arrangements through third-party logistics providers.' },
  { icon: <ClipboardCheck size={21} aria-hidden="true" />, title: 'Transaction documentation', copy: 'Confirm the documents relevant to the transaction and agreed terms.' },
]

const SupplyLogistics = () => (
  <div className="page-content">
    <section className="page-hero">
      <div className="site-container page-hero-inner">
        <p className="eyebrow">Supply &amp; Logistics</p>
        <h1>Coordinating Agricultural Supply from Source to Destination.</h1>
        <p className="page-hero-lede">
          SA AGRO coordinates fulfilment details with relevant suppliers and third-party logistics providers. The proposed arrangements are discussed and confirmed for each transaction.
        </p>
        <Link className="button button-primary" to="/contact?type=rfq">
          Discuss a Supply Requirement <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>

    <section className="content-section" aria-labelledby="coordination-title">
      <div className="site-container">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">Supply coordination</p>
            <h2 id="coordination-title">Key arrangements are confirmed before agreement.</h2>
          </div>
          <p>Logistics costs and schedules depend on the transaction and are confirmed before agreement.</p>
        </div>
        <ol className="supply-coordination-list">
          {coordinationSteps.map((step, index) => (
            <li className="supply-coordination-item" key={step.title}>
              <span className="supply-coordination-icon">{step.icon}</span>
              <span className="supply-coordination-copy">
                <span className="supply-coordination-step">Step 0{index + 1}</span>
                <strong>{step.title}</strong>
                <span>{step.copy}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="content-section logistics-note-section" aria-labelledby="logistics-note-title">
      <div className="site-container logistics-note">
        <div className="logistics-note-mark" aria-hidden="true"><Truck size={24} /></div>
        <div>
          <p className="eyebrow">Third-party logistics</p>
          <h2 id="logistics-note-title">Transport is coordinated with providers relevant to the transaction.</h2>
          <p>SA AGRO does not represent third-party vehicles or facilities as company-owned. Costs, route options and timing are discussed and confirmed before a supply arrangement is agreed.</p>
        </div>
      </div>
    </section>

    <section className="buyer-cta-section">
      <div className="site-container buyer-cta-panel">
        <div>
          <p className="eyebrow">Plan a supply request</p>
          <h2>Share your destination and delivery requirements.</h2>
          <p>Include the product, quantity, destination and any requested packaging details.</p>
        </div>
        <Link className="button button-primary" to="/contact?type=rfq">Request a Quote <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  </div>
)

export default SupplyLogistics
