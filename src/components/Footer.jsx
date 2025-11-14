import React from 'react'
import { FiMail, FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi'

const Footer = () => {
  const footerLinks = {
    product: ['Features', 'Premium', 'How it Works', 'Pricing'],
    company: ['About', 'Blog', 'Careers', 'Contact'],
    legal: ['Privacy', 'Terms', 'Security', 'Cookie Policy'],
    support: ['Help Center', 'FAQs', 'Community', 'Support']
  }

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-grid">
          {/* Logo and Description */}
          <div>
            <div className="footer-logo">
              <div className="logo-circle">
                <span>L</span>
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>LORDAN</span>
            </div>
            <p className="footer-description">
              Your dedicated, private, and secure AI-powered thinking partner. 
              Think better, communicate with confidence.
            </p>
            <div className="footer-social">
              <a href="#"><FiTwitter style={{ fontSize: '20px' }} /></a>
              <a href="#"><FiLinkedin style={{ fontSize: '20px' }} /></a>
              <a href="#"><FiGithub style={{ fontSize: '20px' }} /></a>
              <a href="#"><FiMail style={{ fontSize: '20px' }} /></a>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer-section">
              <h4>{category}</h4>
              <ul>
                {links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            © 2024 Lordan. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer