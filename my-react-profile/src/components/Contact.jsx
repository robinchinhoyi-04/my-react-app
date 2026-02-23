import React from 'react';
import './Contact.css'; 

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2>Get In Touch</h2>
        <p className="contact-subtext">
          I'm currently open to new opportunities and collaborations!
        </p>
        
        <div className="contact-details-only">
          <div className="contact-info">
            <h3>Contact Details</h3>
            <p>
              <strong>Email:</strong> 
              <a href="mailto:robinchinhoyicom@gmail.com"> robinchinhoyicom@gmail.com</a>
            </p>
            <p>
              <strong>Location:</strong> Bindura, Zimbabwe
            </p>
            
            <div className="social-links">
              <a href="https://www.facebook.com/robinchinhoi" target="_blank" rel="noreferrer">
    <i className="fa-brands fa-facebook"></i> Facebook
  </a>
              <br />
                <a href="https://www.linkedin.com/in/robin-chinhoyi-99a24b293/overlay/about-this-profile/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BNLK3yOIERM%2BbzdeCUQWFKw%3D%3D" target="_blank" rel="noreferrer">
    <i className="fa-brands fa-linkedin"></i> LinkedIn
  </a>
            
            </div>
          </div>
        </div> 
      </div> 
    </section>
  );
}

export default Contact;