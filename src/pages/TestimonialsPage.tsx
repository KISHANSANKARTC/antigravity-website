import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SubPageTemplate from '../components/SubPageTemplate';
import AboutNav from '../components/AboutNav';
import './TestimonialsPage.css';

gsap.registerPlugin(ScrollTrigger);

const TestimonialsPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const videoTestimonials = [
    {
      url: "https://www.youtube.com/embed/98CgUJSxhLs",
      desc: "Each one of us has a story in life and this is Hajer Gharbi’s story and her experience with Marc Ellis. We love video feedbacks. They allow you to meet our lovely consultants virtually where they are able to share their honest and helpful experiences. Thank you Hajer. We wish you all the best in your career and we are so happy to change someone’s life!",
      author: "Hajer Gharbi"
    },
    {
      url: "https://www.youtube.com/embed/z-KEVc7-wns",
      desc: "It’s time for some #feedback. We are so thankful for Sohier Lotfy to take out time and come visit our office to give some amazing feedback. This is why we do what we do! We are pleased that you have liked our services and we wish to work with you again. Marc Ellis is #Tech and #Digital firm. If you are looking for the latest #jobs and industry insight, visit our website.",
      author: "Sohier Lotfy"
    },
    {
      url: "https://www.youtube.com/embed/Ixw9uPWu2eM",
      desc: "Let’s hear some feedback! Thank you for the kind words and the feedback. We are delighted to hear that you had such a great experience interacting with our team. We sincerely appreciate your insight because it helps us build a better experience with candidates and clients. We’re really glad you enjoyed our service!",
      author: "Khalid Antepli"
    },
    {
      url: "https://www.youtube.com/embed/debcEPSffjI",
      desc: "Thank you Nabila Oughlu for taking the time to provide your great feedback. You saw the opportunity and you seized it right on time. We were happy to have a great professional like you on board with Marc Ellis Training Academy.",
      author: "Nabila Oughlu"
    },
    {
      url: "https://www.youtube.com/embed/aHJ7yK4RKwk",
      desc: "Thank you Farhan Ghori for taking the time to provide your great feedback. We are pleased that you did not only like our course but the way it was all organised as well. We were happy to have a great professional like you on board with Marc Ellis Training Academy.",
      author: "Farhan Ghori"
    },
    {
      url: "https://www.youtube.com/embed/JGZjUbkYkY8",
      desc: "It’s time to hear some #Feedback! A message from Amna to the ambitious youth of our nation. Amna Mukhaimar, who is an application analyst, was a part of our Marc Ellis Training Academy and has completed two of our courses, Scrum and RPA. At Marc Ellis, we tremendously value feedback.",
      author: "Amna Mukhaimar"
    }
  ];

  const textTestimonials = [
    {
      quote: "This is written to express my thanks and appreciation to Marc Ellis for their continuous support with fulfilling our outsourcing requirements in the UAE. They have successfully managed to place several core personnel who are fundamental to our Digital Transformation projects and future growth.",
      author: "HR Manager – Global System Integrator – AD"
    },
    {
      quote: "We have found Marc Ellis Consulting to be very reliable resource partner, quick in response and dependable when requested to deliver hard to find candidates. They have helped cover many roles for us and are always available to go the extra mile.",
      author: "Group Sourcing Manager – Large Bank in AD"
    },
    {
      quote: "We have been using Marc Ellis Consulting staffing solution for a while to support our recruitment needs for the Middle East region. We have found them to be well versed in knowing the calibre and type of staff needed for our business.",
      author: "Talent Acquisition Manager – Global System Integrator – Dubai"
    },
    {
      quote: "This is written to express my thanks and appreciation for Marc Ellis for their continues support with fulfilling our outsourcing requirements for our project across the UAE. They have successfully managed to place a number of core personnel who are fundamental to our future growth.",
      author: "CEO – AI Healthcare Company, AD"
    },
    {
      quote: "We have been using Marc Ellis staffing solutions to support our bank digitalization journey. We have found them to be well versed in knowing the calibre and type of staff we need for the department and have shown proactivity and professionalism.",
      author: "Hiring Manager – Bank in Abu Dhabi"
    },
    {
      quote: "All I can say is that Marc Ellis Consulting firm is one of the best firms that I have worked for. They will give you all the details and the scheduling of interview is fast. Thanks for this firm, I got the one of the most jobs I wanted to have. Keep on working that way guys!",
      author: "Renzon Cruz – Digital Forensics & Incident Response"
    }
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.text-test-card', {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.text-test-grid',
          start: 'top 80%'
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % videoTestimonials.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + videoTestimonials.length) % videoTestimonials.length);

  return (
    <div ref={containerRef} className="testimonials-page">
      <AboutNav />
      <SubPageTemplate
        title="What clients and<br/>candidates say"
        subtitle="Quality is our number one priority. Throughout the years we have acquired some great feedback from some great companies and candidates whom we have supported."
        seoTitle="Testimonials | Marc Ellis Success Stories"
        seoDesc="Watch and read testimonials from our clients and candidates. Quality recruitment and training services across the UAE, KSA, and beyond."
        canonical="/about/testimonials"
        content={
          <div className="testimonials-content">
            {/* Video Slider Section */}
            <section className="sub-section video-slider-section">
              <div className="slider-wrapper">
                <div className="video-main-frame">
                  <iframe
                    width="100%"
                    height="100%"
                    src={videoTestimonials[activeSlide].url}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-info">
                  <div className="video-desc-box">
                    <p className="video-desc">{videoTestimonials[activeSlide].desc}</p>
                    <h4 className="video-author">— {videoTestimonials[activeSlide].author}</h4>
                  </div>
                  <div className="slider-controls">
                    <button onClick={prevSlide} className="slider-btn">←</button>
                    <span className="slider-counter">{activeSlide + 1} / {videoTestimonials.length}</span>
                    <button onClick={nextSlide} className="slider-btn">→</button>
                  </div>
                </div>
              </div>
            </section>

            {/* Text Testimonials Section */}
            <section className="sub-section text-test-section">
              <div className="text-test-grid">
                {textTestimonials.map((t, i) => (
                  <div key={i} className="text-test-card">
                    <p className="test-quote">“{t.quote}”</p>
                    <h5 className="test-author">{t.author}</h5>
                  </div>
                ))}
              </div>
            </section>
          </div>
        }
      />
    </div>
  );
};

export default TestimonialsPage;
