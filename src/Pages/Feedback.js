import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import './Feedback.css'; // Custom CSS for additional styling

function Feedback() {
  const teamMembers = [
 
    {
      name: 'Jyoti Kumari',
      linkedin:'https://www.linkedin.com/in/jyoti-chaudhary-1950a1322/ ',
      image: 'https://portfolio-omega-lake-37.vercel.app/static/media/HeroImage.efa95b09e2bee45faf37.jpg',
    },
  ];

  return (
    <div className="feedback-container">
      {/* Hero Section */}
      <section className="hero-section text-center py-4">
        <div className="container">
        <h1 className="display-4">About Us</h1>
          <div className="divider"></div>
          <h3 className="lead animated-text">
            "Welcome to <strong>SignFusion</strong>! We are a team of passionate developers dedicated to creating innovative solutions that bridge the communication gap between the hearing and the deaf communities."
          </h3>
        </div>
      </section>


      {/* Team Section */}
      <section className="team-section py-4">
        <div className="container">
          <div className="text-center mb-4">
            <h2>Our Team</h2>
            <div className="divider"></div>
            <h3 className="team-description mx-auto">
              Meet the passionate individuals behind SignFusion who are dedicated to making communication accessible for everyone.
            </h3>
          </div>
          <div className="row justify-content-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-md-6 col-lg-3 text-center mb-4">
                <div className="team-card p-3 shadow rounded-lg">
                  <img src={member.image} alt={member.name} className="img-fluid rounded-circle mb-3 team-image" />
                  <h5 className="team-name">{member.name}</h5>
                  <p className="text-muted team-role">{member.role}</p>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm linkedin-btn">
                    <i className="fa fa-linkedin me-2"></i> LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section py-4">
        <div className="container">
          <div className="text-center">
            <h2>Our Mission</h2>
            <div className="divider"></div>
            <h3 className="mission-text mx-auto">
              Our mission is to provide a seamless and intuitive platform for converting text and speech into Indian Sign Language (ISL) using 3D avatar animations. We aim to make communication accessible and inclusive for everyone.
            </h3>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="what-we-do-section py-4">
        <div className="container">
          <div className="text-center">
            <h2>What We Do</h2>
            <div className="divider"></div>
            <h3 className="what-we-do-text mx-auto">
              We leverage cutting-edge technologies like React, Three.js, and speech recognition to create an interactive and accessible experience. Our platform allows users to input text or speech, which is then translated into ISL gestures performed by a 3D avatar.
            </h3>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section py-4">
        <div className="container">
          <div className="text-center mb-4">
            <h2>Contact Us</h2>
            <div className="divider"></div>
            <h3 className="contact-description mx-auto">
              Have questions about SignFusion? Want to partner with us? We'd love to hear from you!
            </h3>
          </div>
          <div className="row">
            <div className="col-md-6 text-center">
              <p>
                <a href="mailto:support@signfusion.com" className="contact-link">
                  <i className="fa fa-envelope me-3"></i> support@signfusion.com
                </a>
              </p>
              <p>
                <a href="tel:+917903658301" className="contact-link">
                  <i className="fa fa-phone me-3"></i> +91 7903658301
                </a>
              </p>
            </div>
            <div className="col-md-6 text-center">
              <p>
                <a
                  href="https://www.linkedin.com/in/himazing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <img
                    src="https://static.vecteezy.com/system/resources/previews/017/339/624/original/linkedin-icon-free-png.png"
                    alt="LinkedIn"
                    className="linkedin-icon"
                  />
                  Follow Us on LinkedIn
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Feedback;