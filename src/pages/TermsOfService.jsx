import { FileText, Scale } from 'lucide-react'

const TermsOfService = () => (
  <div className="policy-page">
    <div className="site-container policy-content">
      <header className="policy-header">
        <span className="policy-icon"><Scale size={22} aria-hidden="true" /></span>
        <div>
          <p className="eyebrow">Website information</p>
          <h1>Terms of Service</h1>
        </div>
      </header>
      <div className="policy-body">
        <section>
          <h2>Website enquiries</h2>
          <p>This website provides information about SA AGRO NIG LTD and a way to prepare an enquiry email. The website does not accept orders or take payments.</p>
        </section>
        <section>
          <h2>Product and sourcing information</h2>
          <p>Product details are general enquiry information. Availability, specifications, quantities, prices, packaging, logistics and other terms are confirmed for an individual transaction before any supply arrangement is agreed.</p>
          <p>A product listing or enquiry is not a confirmation of stock, a guaranteed specification or a binding quotation.</p>
        </section>
        <section>
          <h2>Third-party arrangements</h2>
          <p>Supplier information and third-party logistics arrangements are discussed as part of an enquiry. Costs, responsibilities and timing depend on the transaction and are confirmed separately by agreement.</p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>For questions about these website terms, email <a href="mailto:admin@saagro.com.ng">admin@saagro.com.ng</a>.</p>
        </section>
      </div>
      <a className="policy-contact-link" href="mailto:admin@saagro.com.ng"><FileText size={16} aria-hidden="true" /> Contact administration</a>
    </div>
  </div>
)

export default TermsOfService
