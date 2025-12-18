import './ContactInfo.css'

function ContactInfo() {
  // You can update this contact number
  const contactNumber = "+1 (555) 123-4567"

  return (
    <div className="contact-info">
      <h2>Contact Us</h2>
      <div className="contact-details">
        <div className="contact-item">
          <span className="contact-icon">📞</span>
          <div className="contact-content">
            <p className="contact-label">Phone Number</p>
            <a href={`tel:${contactNumber.replace(/\s/g, '')}`} className="contact-value">
              {contactNumber}
            </a>
          </div>
        </div>
        <p className="contact-note">
          Call us for inquiries, orders, or support. We're here to help!
        </p>
      </div>
    </div>
  )
}

export default ContactInfo

