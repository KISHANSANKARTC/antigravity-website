import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SEO from '../components/SEO';
import './SubPage.css';

const hrServices = [
  {
    tag: "STRATEGY",
    title: "HR Strategy",
    desc: "Develop an effective HR strategy aligned with your organization's goals and objectives. Our strategic HR solutions ensure that your human capital supports your overall business strategy and drives sustainable growth."
  },
  {
    tag: "STRUCTURE",
    title: "Organizational Design",
    desc: "Optimize your organizational structure and design to enhance efficiency and effectiveness. Our experts help you create a framework that enables streamlined processes, clear reporting lines, and improved collaboration."
  },
  {
    tag: "INSIGHT",
    title: "Employee Surveys",
    desc: "Gain valuable insights into your workforce through comprehensive employee surveys. We design and administer surveys to measure employee satisfaction, engagement, and overall organizational health."
  },
  {
    tag: "TALENT",
    title: "Competency Models",
    desc: "Develop competency models that outline the knowledge, skills, and behaviors required for success in specific roles — aligning talent acquisition, performance management, and learning initiatives."
  },
  {
    tag: "REWARDS",
    title: "Benefits & Compensation",
    desc: "Create competitive benefits and compensation packages that attract and retain top talent. We help you design comprehensive and equitable programs that motivate employees while aligning with your budget."
  },
  {
    tag: "GROWTH",
    title: "Coaching & Mentoring",
    desc: "Foster employee growth and development through personalized coaching and mentoring programs. Our experienced coaches provide guidance and support to enhance individual performance and leadership capabilities."
  },
  {
    tag: "ANALYTICS",
    title: "HR Analytics",
    desc: "Harness the power of data and analytics to gain actionable insights into your HR processes. Our HR analytics services help you make informed decisions, optimize resource allocation, and drive continuous improvement."
  },
  {
    tag: "COMPLIANCE",
    title: "Policies & Procedures",
    desc: "Establish robust HR policies and procedures that promote compliance, fairness, and consistency across your organization. Our experts develop customized policies tailored to your specific industry and needs."
  },
  {
    tag: "CONTINUITY",
    title: "Succession Planning",
    desc: "Develop a talent pipeline and ensure smooth leadership transitions with our succession planning solutions. We help you identify and develop high-potential employees, ensuring business continuity and long-term success."
  },
  {
    tag: "LEARNING",
    title: "Learning & Development",
    desc: "Invest in your employees' growth and skill development through our learning and development programs. We design and deliver customized training initiatives that align with your business objectives."
  },
  {
    tag: "CHANGE",
    title: "Change Management",
    desc: "Navigate organizational change effectively with our change management expertise. We provide strategic guidance, communication plans, and training to support your employees through transitions."
  },
  {
    tag: "LOCAL",
    title: "Localization",
    desc: "Our HR Localization service meets Emiratization and Saudization needs. Our experts ensure compliance and efficient execution, helping you navigate local workforce regulations seamlessly."
  },
];

const HRServicesPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll('.reveal-text');
    elements.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          }
        }
      );
    });

    window.scrollTo(0, 0);
  }, []);

  const hrSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "HR Consultancy & Services",
    "provider": {
      "@type": "Organization",
      "name": "Marc Ellis"
    },
    "description": "Comprehensive HR solutions including strategy, organizational design, and localization for Emiratization and Saudization."
  };

  return (
    <div className="sub-page hr-services-page" ref={containerRef}>
      <SEO 
        title="HR Consultancy & Services | Marc Ellis"
        description="Optimize your HR operations with Marc Ellis. Expert HR strategy, organizational design, localization (Emiratization/Saudization), and change management in the GCC."
        canonical="/hr-services"
        schema={hrSchema}
      />
      <div className="sub-container">

        {/* Hero Section */}
        <section className="sub-hero">
          <h1 className="reveal-text">HR<br/>SERVICES.</h1>
          <p className="reveal-text subtitle">
            Optimize your HR operations with our expert services and solutions.
          </p>
        </section>

        {/* Intro */}
        <section className="sub-section">
          <div className="text-block reveal-text">
            <h2>Your Strategic HR Partner</h2>
            <p>
              We offer a wide range of HR solutions designed to enhance organizational performance and
              drive success. Our team of HR experts is dedicated to providing tailored services to meet
              your unique needs. Whether you are a small business or a large corporation, we have the
              expertise and experience to support you.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="sub-section">
          <h2 className="reveal-text">Our HR Services</h2>
          <div className="grid-3" style={{ marginTop: '3rem' }}>
            {hrServices.map((svc, i) => (
              <div className="grid-item reveal-text" key={i}>
                <span className="text-mono marigold-text">{svc.tag}</span>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Other Services note */}
        <section className="sub-section">
          <div className="text-block reveal-text">
            <h2>Flexible Engagement Models</h2>
            <p>
              In addition to the above, we offer a comprehensive range of human resource services,
              such as full-time or temporary outsourcing, project-based consulting for large-scale as
              well as smaller-scale initiatives, and hourly, daily, and monthly rates depending on your
              capacity and resources.
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              We always welcome new clients who are seeking consultative assistance — contact us and we
              will be happy to arrange a call back or a meeting.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <h2 className="reveal-text">Streamline your HR today.</h2>
          <a href="/#contact" className="cta-button reveal-text">Consult an Expert →</a>
        </section>

      </div>
    </div>
  );
};

export default HRServicesPage;
