import { useState } from 'react'
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import products from '../data/products'

const enquiryTypeOptions = [
  { value: 'general', label: 'General enquiry' },
  { value: 'product', label: 'Product enquiry' },
  { value: 'rfq', label: 'Request for Quotation' },
  { value: 'supplier', label: 'Supplier enquiry' },
  { value: 'administrative', label: 'Administrative enquiry' },
]

function initialFormData() {
  const query = new URLSearchParams(window.location.search)
  const type = enquiryTypeOptions.some((option) => option.value === query.get('type')) ? query.get('type') : 'general'
  const productSlug = query.get('product') || ''
  const selectedProduct = products.find((product) => product.slug === productSlug)

  return {
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    enquiryType: type,
    product: selectedProduct?.slug || '',
    quantity: '',
    destination: '',
    specifications: '',
    message: '',
  }
}

function emailRouting(type) {
  if (type === 'administrative') return { to: 'admin@saagro.com.ng', cc: '' }
  if (type === 'product' || type === 'rfq') return { to: 'sales@saagro.com.ng', cc: 'admin@saagro.com.ng' }
  return { to: 'info@saagro.com.ng', cc: 'admin@saagro.com.ng' }
}

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData)
  const selectedTypeLabel = enquiryTypeOptions.find((option) => option.value === formData.enquiryType)?.label || 'General enquiry'

  const updateField = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const openEmailDraft = (event) => {
    event.preventDefault()
    const { to, cc } = emailRouting(formData.enquiryType)
    const selectedProduct = products.find((product) => product.slug === formData.product)?.name || formData.product || 'Not specified'
    const subject = `${selectedTypeLabel}${formData.product ? ` — ${selectedProduct}` : ''}`
    const body = [
      `Enquiry type: ${selectedTypeLabel}`,
      `Name: ${formData.fullName}`,
      `Company: ${formData.companyName || 'Not provided'}`,
      `Email: ${formData.email}`,
      `Phone / WhatsApp: ${formData.phone || 'Not provided'}`,
      `Product: ${selectedProduct}`,
      `Quantity: ${formData.quantity || 'Not provided'}`,
      `Destination: ${formData.destination || 'Not provided'}`,
      `Specifications: ${formData.specifications || 'Not provided'}`,
      '',
      'Message:',
      formData.message,
    ].join('\n')
    const query = new URLSearchParams({ subject, body })
    if (cc) query.set('cc', cc)
    window.location.href = `mailto:${to}?${query.toString()}`
  }

  return (
    <div className="page-content">
      <section className="page-hero contact-page-hero">
        <div className="site-container page-hero-inner">
          <p className="eyebrow">Contact / Request a Quote</p>
          <h1>Tell us what you need to source.</h1>
          <p className="page-hero-lede">Share a general question, product enquiry, supplier enquiry or request for quotation with the SA AGRO NIG LTD team.</p>
        </div>
      </section>

      <section className="content-section contact-section" aria-labelledby="contact-form-title">
        <div className="site-container contact-layout">
          <aside className="contact-information" aria-labelledby="contact-information-title">
            <p className="eyebrow">Talk to our team</p>
            <h2 id="contact-information-title">Choose a direct contact channel.</h2>
            <p>For a quote request, include the product, quantity, destination and relevant specifications.</p>

            <div className="contact-detail-list">
              <a href="mailto:info@saagro.com.ng?cc=admin%40saagro.com.ng" className="contact-detail-card">
                <span className="contact-detail-icon"><Mail size={19} aria-hidden="true" /></span>
                <span><strong>General enquiries</strong><small>info@saagro.com.ng</small></span>
              </a>
              <a href="mailto:sales@saagro.com.ng?cc=admin%40saagro.com.ng" className="contact-detail-card">
                <span className="contact-detail-icon"><Mail size={19} aria-hidden="true" /></span>
                <span><strong>Product enquiries &amp; RFQs</strong><small>sales@saagro.com.ng</small></span>
              </a>
              <a href="mailto:admin@saagro.com.ng" className="contact-detail-card">
                <span className="contact-detail-icon"><Mail size={19} aria-hidden="true" /></span>
                <span><strong>Administrative enquiries</strong><small>admin@saagro.com.ng</small></span>
              </a>
              <a href="tel:+2347064706084" className="contact-detail-card">
                <span className="contact-detail-icon"><Phone size={19} aria-hidden="true" /></span>
                <span><strong>Phone</strong><small>+234 706 470 6084</small></span>
              </a>
              <div className="contact-detail-card">
                <span className="contact-detail-icon"><MapPin size={19} aria-hidden="true" /></span>
                <span><strong>Operating from</strong><small>Kwara State, Nigeria</small></span>
              </div>
            </div>

            <div className="whatsapp-contact-panel">
              <h3>WhatsApp</h3>
              <a href="https://wa.me/2347064706084" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} aria-hidden="true" /> 07064706084 <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="https://wa.me/2347068533807" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} aria-hidden="true" /> 07068533807 <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </aside>

          <div className="enquiry-form-panel">
            <p className="eyebrow">Buyer and supplier enquiries</p>
            <h2 id="contact-form-title">Share your requirements</h2>
            <p className="form-intro">Fields marked required are needed to prepare an email draft.</p>
            <form className="enquiry-form" onSubmit={openEmailDraft}>
              <div className="form-field">
                <label htmlFor="fullName">Full name <span aria-hidden="true">*</span></label>
                <input id="fullName" name="fullName" autoComplete="name" required value={formData.fullName} onChange={updateField} />
              </div>
              <div className="form-field">
                <label htmlFor="companyName">Company name</label>
                <input id="companyName" name="companyName" autoComplete="organization" value={formData.companyName} onChange={updateField} />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
                <input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={updateField} />
              </div>
              <div className="form-field">
                <label htmlFor="phone">Phone / WhatsApp</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={updateField} />
              </div>
              <div className="form-field">
                <label htmlFor="enquiryType">Enquiry type <span aria-hidden="true">*</span></label>
                <select id="enquiryType" name="enquiryType" required value={formData.enquiryType} onChange={updateField}>
                  {enquiryTypeOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="product">Product</label>
                <select id="product" name="product" value={formData.product} onChange={updateField}>
                  <option value="">Select a product (optional)</option>
                  {products.map((product) => <option value={product.slug} key={product.slug}>{product.name}</option>)}
                  <option value="Other / not listed">Other / not listed</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="quantity">Quantity</label>
                <input id="quantity" name="quantity" value={formData.quantity} onChange={updateField} placeholder="Amount and unit, if known" />
              </div>
              <div className="form-field">
                <label htmlFor="destination">Destination</label>
                <input id="destination" name="destination" value={formData.destination} onChange={updateField} placeholder="City, state or country" />
              </div>
              <div className="form-field form-field-wide">
                <label htmlFor="specifications">Specifications</label>
                <textarea id="specifications" name="specifications" rows="3" value={formData.specifications} onChange={updateField} placeholder="Product form, grade, packaging or other requirements" />
              </div>
              <div className="form-field form-field-wide">
                <label htmlFor="message">Message <span aria-hidden="true">*</span></label>
                <textarea id="message" name="message" rows="5" required value={formData.message} onChange={updateField} placeholder="Share any other details for your enquiry." />
              </div>
              <div className="form-submit-row form-field-wide">
                <button className="button button-primary" type="submit">Open email draft <ArrowRight size={16} aria-hidden="true" /></button>
                <p>Your device’s email app will open a draft addressed to the relevant team. This website does not send or store the enquiry.</p>
              </div>
            </form>
            <p className="supplier-routing-note">Supplier enquiries open a draft to the general enquiries team.</p>
          </div>
        </div>
      </section>
      <div className="site-container contact-catalog-link"><Link to="/products" className="text-link">Browse the product catalogue <ArrowRight size={15} aria-hidden="true" /></Link></div>
    </div>
  )
}

export default Contact
