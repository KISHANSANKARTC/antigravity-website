import React from 'react';
import { NavLink } from 'react-router-dom';
import './AboutNav.css';

const AboutNav: React.FC = () => {
  return (
    <nav className="about-sub-nav">
      <div className="about-nav-container">
        <NavLink to="/about" end className={({ isActive }) => isActive ? "about-nav-link active" : "about-nav-link"}>
          About Us
        </NavLink>
        <NavLink to="/about/team" className={({ isActive }) => isActive ? "about-nav-link active" : "about-nav-link"}>
          Meet the Team
        </NavLink>
        <NavLink to="/about/careers" className={({ isActive }) => isActive ? "about-nav-link active" : "about-nav-link"}>
          Work for Us
        </NavLink>
        <NavLink to="/about/testimonials" className={({ isActive }) => isActive ? "about-nav-link active" : "about-nav-link"}>
          Testimonials
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => isActive ? "about-nav-link active" : "about-nav-link"}>
          Message
        </NavLink>
      </div>
    </nav>
  );
};

export default AboutNav;
