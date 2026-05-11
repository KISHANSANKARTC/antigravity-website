import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './SubPage.css';
import './ContactFullPage.css';

const offices = [
  { city: 'Dubai', country: 'UAE', phone: '+971 (0) 45 542 807', flag: '🇦🇪' },
  { city: 'London', country: 'UK', phone: '+44 (0) 207 148 1130', flag: '🇬🇧' },
  { city: 'Riyadh', country: 'KSA', phone: '+966 (0) 11 5122566', flag: '🇸🇦' },
];

const ContactMediaPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });

  useEffect(() => {
    if (!containerRef.current) return;
    const elements = containerRef.current.querySelectorAll('.reveal-text');
    elements.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' }
        }
      );
    });
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="sub-page contact-media-page" ref={containerRef}>
      <div className="sub-container">

        <section className="sub-hero">
          <h1 className="reveal-text">GET IN<br/>TOUCH.</h1>
          <p className="reveal-text subtitle">
            We always welcome new clients seeking consultative assistance. Let's arrange a conversation.
          </p>
        </section>

        {/* Offices */}
        <section className="sub-section">
          <h2 className="reveal-text">Our Offices</h2>
          <div className="offices-grid reveal-text">
            {offices.map((office, i) => (
              <div className="office-card" key={i}>
                <span className="office-flag">{office.flag}</span>
                <h3 className="office-city">{office.city}</h3>
                <p className="office-country text-mono">{office.country}</p>
                <a href={`tel:${office.phone.replace(/\s|\(|\)/g, '')}`} className="office-phone">
                  {office.phone}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Email */}
        <section className="sub-section">
          <div className="text-block reveal-text">
            <h2>Email Us</h2>
            <p>
              Reach our team directly at{' '}
              <a href="mailto:info@marc-ellis.com" className="contact-email-link">
                info@marc-ellis.com
              </a>
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <section className="sub-section">
          <h2 className="reveal-text">Send Us a Message</h2>
          {!submitted ? (
            <form className="contact-form reveal-text" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    className="form-input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className="form-input"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-company" className="form-label">Company</label>
                <input
                  id="contact-company"
                  type="text"
                  className="form-input"
                  placeholder="Your company name"
                  value={form.company}
                  onChange={e => setForm({ ...form, company: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">Message *</label>
                <textarea
                  id="contact-message"
                  required
                  className="form-input form-textarea"
                  placeholder="How can we help you?"
                  rows={6}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button id="contact-submit" type="submit" className="cta-button" style={{ border: 'none', cursor: 'pointer' }}>
                Send Message →
              </button>
            </form>
          ) : (
            <div className="form-success reveal-text">
              <span className="form-success-icon">✓</span>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. A member of our team will be in touch shortly.</p>
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

export default ContactMediaPage;
