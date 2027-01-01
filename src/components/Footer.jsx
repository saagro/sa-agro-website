import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => (
  <footer className="site-footer">
    <div className="site-container">
      <div className="footer-main">
        <section className="footer-brand" aria-labelledby="footer-brand-heading">
          <Link to="/" className="brand-lockup footer-brand-lockup" aria-label="SA AGRO NIG LTD home">
            <img className="brand-logo" src="/logo_emblem.png" alt="SA AGRO NIG LTD" />
          </Link>
          <h2 id="footer-brand-heading" className="footer-heading">Agricultural sourcing, trading &amp; supply.</h2>
          <p className="footer-copy">Connecting agricultural producers and commodity suppliers with commercial buyers.</p>
        </section>

        <nav className="footer-column" aria-label="Explore the website">
          <h2 className="footer-heading">Explore</h2>
          <ul>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/sourcing-quality">Sourcing &amp; Quality</Link></li>
            <li><Link to="/supply-logistics">Supply &amp; Logistics</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact / Request a Quote</Link></li>
          </ul>
        </nav>

        <nav className="footer-column" aria-label="Policies">
          <h2 className="footer-heading">Information</h2>
          <ul>
            <li><Link to="/privacy">Privacy policy</Link></li>
            <li><Link to="/terms">Terms of service</Link></li>
          </ul>
        </nav>

        <section className="footer-column footer-contact" aria-labelledby="footer-contact-heading">
          <h2 id="footer-contact-heading" className="footer-heading">Get in touch</h2>
          <address>
            <span className="footer-address-external">
              <MapPin size={17} aria-hidden="true" />
              <span>Kwara State, Nigeria</span>
            </span>
            <a href="tel:+2347064706084">
              <Phone size={17} aria-hidden="true" />
              <span>+234 706 470 6084</span>
            </a>
            <a href="tel:+2347068533807">
              <Phone size={17} aria-hidden="true" />
              <span>+234 706 853 3807</span>
            </a>
            <a href="https://wa.me/2347064706084" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden="true" />
              <span>WhatsApp: 0706 470 6084</span>
            </a>
            <a href="https://wa.me/2347068533807" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden="true" />
              <span>WhatsApp: 0706 853 3807</span>
            </a>
            <a href="mailto:info@saagro.com.ng?cc=admin%40saagro.com.ng">
              <Mail size={17} aria-hidden="true" />
              <span>info@saagro.com.ng</span>
            </a>
            <a href="mailto:sales@saagro.com.ng?cc=admin%40saagro.com.ng">
              <Mail size={17} aria-hidden="true" />
              <span>sales@saagro.com.ng</span>
            </a>
            <a href="mailto:admin@saagro.com.ng">
              <Mail size={17} aria-hidden="true" />
              <span>admin@saagro.com.ng</span>
            </a>
          </address>
        </section>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SA AGRO NIG LTD. All rights reserved.</p>
        <a href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>
)

export default Footer
