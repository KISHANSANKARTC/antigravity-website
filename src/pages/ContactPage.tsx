import React, { useState } from 'react';
import SubPageTemplate from '../components/SubPageTemplate';
import './ContactPage.css';

const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SubPageTemplate
      title="GET IN<br/>TOUCH."
      subtitle="Speak to the right team at Marc Ellis."
      seoTitle="Contact Marc Ellis | Dubai, Riyadh, Doha"
      seoDesc="Get in touch with Marc Ellis — general enquiries and Training Academy contacts. Headquartered in Dubai, with reach across the GCC."
      canonical="/contact"
      content={
        <div className="contact-page-content">
          <h1 className="sr-only">Get in touch.</h1>

          {/* Intro Section */}
          <section className="sub-section">
            <span className="text-mono marigold-text reveal-text">CONTACT</span>
            <h2 className="reveal-text">Speak to the right team.</h2>
            <p className="reveal-text lede">
              Two direct routes into Marc Ellis. Each is monitored by the team responsible for that service.
            </p>
          </section>

          {/* Contact Cards */}
          <section className="sub-section bg-darker">
            <div className="engagement-grid">
              <div className="engagement-item reveal-text">
                <span className="text-mono marigold-text">01</span>
                <h3>General enquiries</h3>
                <a href="mailto:enquiry@marc-ellis.com" className="contact-email">enquiry@marc-ellis.com</a>
                <p style={{ marginTop: '1rem', opacity: 0.7 }}>
                  For recruitment, RPO, outsourcing, executive search, managed services and AI Agent Solutions enquiries.
                </p>
              </div>
              <div className="engagement-item reveal-text">
                <span className="text-mono marigold-text">02</span>
                <h3>Training Academy</h3>
                <a href="mailto:academy@marc-ellis.com" className="contact-email">academy@marc-ellis.com</a>
                <p style={{ marginTop: '1rem', opacity: 0.7 }}>
                  For Training Academy course enquiries and Corporate Training programmes.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Form */}
          <section className="sub-section">
            {submitted ? (
              <div className="submission-success reveal-text">
                <h2 className="marigold-text">Thank you.</h2>
                <p>Your message has been received and will be routed to the right team. We will be in touch within two business days.</p>
              </div>
            ) : (
              <div className="contact-form-wrapper">
                <h2 className="reveal-text">Or send us a message.</h2>
                <form className="contact-form reveal-text" onSubmit={handleSubmit}>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>FULL NAME *</label>
                      <input type="text" required placeholder="Your full name" />
                    </div>
                    <div className="form-group">
                      <label>EMAIL *</label>
                      <input type="email" required placeholder="email@address.com" />
                    </div>
                    <div className="form-group">
                      <label>COMPANY</label>
                      <input type="text" placeholder="Your company name" />
                    </div>
                    <div className="form-group">
                      <label>COUNTRY</label>
                      <select required>
                        <option value="">Select country</option>
                        <option value="UAE">UAE</option>
                        <option value="KSA">KSA</option>
                        <option value="Qatar">Qatar</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>SERVICE OF INTEREST</label>
                      <select required>
                        <option value="">Select service</option>
                        <option value="Recruitment">Recruitment</option>
                        <option value="RPO">RPO</option>
                        <option value="Outsourcing">Outsourcing</option>
                        <option value="Executive Search">Executive Search</option>
                        <option value="Managed Services">Managed Services</option>
                        <option value="Training">Training</option>
                        <option value="AI Agent Solutions">AI Agent Solutions</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group" style={{ marginTop: '2rem' }}>
                    <label>MESSAGE *</label>
                    <textarea rows={5} required placeholder="How can we help you?"></textarea>
                  </div>
                  <button type="submit" className="cta-button" style={{ marginTop: '3rem' }}>SEND MESSAGE</button>
                </form>
              </div>
            )}
          </section>

          {/* Office Block */}
          <section className="sub-section light-section" style={{ color: '#000' }}>
            <div className="office-grid reveal-text">
              <div className="office-info">
                <h2 style={{ marginBottom: '2rem' }}>Headquarters</h2>
                <div style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
                  <p><strong>Marc Ellis Consulting & Trading LLC</strong></p>
                  <p>Dubai, United Arab Emirates</p>
                  <p>Operating across the UAE, Saudi Arabia and Qatar</p>
                  <p style={{ marginTop: '1rem', fontSize: '0.9rem', opacity: 0.6 }}>(Full street address to be confirmed.)</p>
                </div>
              </div>
              <div className="office-map-placeholder">
                {/* Visual element representing GCC reach */}
                <div className="gcc-visual text-mono marigold-text">
                  DUBAI · RIYADH · DOHA
                </div>
              </div>
            </div>
          </section>
        </div>
      }
    />
  );
};

export default ContactPage;
