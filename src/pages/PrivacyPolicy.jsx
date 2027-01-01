import { Mail, Shield } from 'lucide-react'

const PrivacyPolicy = () => (
  <div className="policy-page">
    <div className="site-container policy-content">
      <header className="policy-header">
        <span className="policy-icon"><Shield size={22} aria-hidden="true" /></span>
        <div>
          <p className="eyebrow">Website information</p>
          <h1>Privacy Policy</h1>
        </div>
      </header>
      <div className="policy-body">
        <section>
          <h2>Contact and enquiry links</h2>
          <p>The enquiry form on this website prepares a message in your device’s email application. The website does not send the message or store the form fields. You choose whether to send the email from your email application.</p>
          <p>If you send an email or contact SA AGRO NIG LTD through WhatsApp, the information you provide is handled through that service and the relevant company inbox. Please avoid including information that is not needed for your enquiry.</p>
        </section>
        <section>
          <h2>External services</h2>
          <p>Email and WhatsApp links open services outside this website. Their privacy practices apply when you use those services.</p>
        </section>
        <section>
          <h2>Questions</h2>
          <p>For questions about this website’s contact links, email <a href="mailto:admin@saagro.com.ng">admin@saagro.com.ng</a>.</p>
        </section>
      </div>
      <a className="policy-contact-link" href="mailto:admin@saagro.com.ng"><Mail size={16} aria-hidden="true" /> Contact administration</a>
    </div>
  </div>
)

export default PrivacyPolicy
