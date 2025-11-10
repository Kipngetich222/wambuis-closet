import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Contact Us</h2>
          <p>Get in touch with our hair experts</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'start' }}>
          {/* Contact Form */}
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="product-inquiry">Product Inquiry</option>
                  <option value="style-advice">Style Advice</option>
                  <option value="order-support">Order Support</option>
                  <option value="wholesale">Wholesale Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h3 style={{ color: '#C2185B', marginBottom: '30px' }}>Get In Touch</h3>
            
            {/* <div style={{ marginBottom: '30px' }}>
              <h4>📍 Store Location</h4>
              <p>123 Hair Beauty Plaza<br />Nairobi, Kenya</p>
            </div> */}

            <div style={{ marginBottom: '30px' }}>
              <h4>📞 Phone Numbers</h4>
              <p>+254 712 345 678<br />+254 734 567 890</p>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <h4>✉️ Email</h4>
              <p>info@wambuiscloset.com<br />support@wambuiscloset.com</p>
            </div>

            {/* <div style={{ marginBottom: '30px' }}>
              <h4>🕒 Business Hours</h4>
              <p>Monday - Friday: 9:00 AM - 6:00 PM<br />
                 Saturday: 10:00 AM - 4:00 PM<br />
                 Sunday: Closed</p>
            </div> */}

            <div>
              <h4>💬 Quick Response</h4>
              <p>We typically respond to all inquiries within 2-4 hours during business hours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;