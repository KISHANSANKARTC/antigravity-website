import React from 'react';
import SubPageTemplate from '../components/SubPageTemplate';
import AboutNav from '../components/AboutNav';

const MessagePage: React.FC = () => {
  return (
    <>
      <AboutNav />
      <SubPageTemplate
        title="MESSAGE FROM<br/>THE DIRECTORS."
        subtitle="Our shared passion for technology fuels our collective mission. Guided by passion and expertise, we lead the charge in transforming the tech industry."
        seoTitle="Message from the Directors | Marc Ellis"
        seoDesc="Read a message from the Directors of Marc Ellis about their vision for the Middle East's digital future and commitment to technological progress."
        canonical="/about/message"
        content={
          <div className="message-content">
            <section className="sub-section grid-2 align-center">
              <div className="reveal-img-container" style={{ borderRadius: '24px', overflow: 'hidden', height: '600px' }}>
                <img src="/assets/message.jpeg" alt="Directors of Marc Ellis" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="reveal-text">
                <p style={{ fontSize: '1.8rem', fontStyle: 'italic', color: 'var(--color-marigold)', marginBottom: '3rem', lineHeight: 1.2 }}>
                  “Together, let’s build a digital future for the Middle East.”
                </p>
                <p style={{ fontSize: '1.4rem', lineHeight: 1.6, color: '#ccc' }}>
                  As the Directors of Marc Ellis, we are united by a profound passion for technology 
                  and a steadfast commitment to the advancement of the digital landscape.
                </p>
              </div>
            </section>

            <section className="sub-section" style={{ paddingTop: 0 }}>
              <div className="reveal-text" style={{ maxWidth: '900px', fontSize: '1.4rem', lineHeight: 1.7, color: '#ccc' }}>
                <p style={{ marginBottom: '2rem' }}>
                  As the Directors of Marc Ellis, we are united by a profound passion for technology and a steadfast commitment to the advancement of the digital landscape. Our collective mission goes beyond business growth; it encapsulates a vision for the future – a future where technology is an integral part of progress.
                </p>
                
                <p style={{ marginBottom: '2rem' }}>
                  We envision Marc Ellis not just as a business, but as a key player in the digital ecosystem of the Middle East. Our aim is to enable organizations across the region, particularly in the United Arab Emirates, to embrace the benefits of digitization and propel themselves towards a technologically-advanced future.
                </p>
                
                <p style={{ marginBottom: '2rem' }}>
                  The journey towards digitization is an ambitious one, and we are wholly committed to supporting the Middle East in this transformative process. We believe that our specialized recruitment and outsourcing services play a pivotal role in this journey, by bringing the best technology and digital talents to the organizations that are driving this change.
                </p>
                
                <p style={{ marginBottom: '2rem' }}>
                  We are not just working towards our own growth at Marc Ellis; we are investing in the future of the Middle East, shaping a digital tomorrow that promises innovation, growth, and success.
                </p>
                
                <div style={{ marginTop: '6rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '3rem' }}>
                  <h4 style={{ color: '#fff', fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 950 }}>THE DIRECTORS</h4>
                  <p className="text-mono" style={{ color: 'var(--color-marigold)', marginTop: '0.5rem' }}>Marc Ellis Global Leadership</p>
                </div>
              </div>
            </section>
          </div>
        }
      />
    </>
  );
};

export default MessagePage;
