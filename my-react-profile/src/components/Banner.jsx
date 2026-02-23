import React from 'react';
import './Banner.css';
import profile1 from '../assets/profile1.png';

const Banner = () => {
  return (
    <header className="banner">
      <div className="banner-overlay">
        <img
          src={profile1}
          alt="My Profile"
          className="profile1"
          loading="eager" 
        />
        <div className="banner-text">
          <h1>Welcome to My Profile</h1>
          <p>Front-end Web Developer </p>
          <div className="banner-cta">
            <button className="btn-primary">View Projects</button>
            <button className="btn-secondary">Let's Talk</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Banner;