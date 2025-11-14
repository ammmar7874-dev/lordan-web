import React from 'react'

const Hero = () => {
  return (
    <section className="hero">
      {/* Background Pattern */}
      <div className="hero-pattern">
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="hero-content">
        <div className="hero-grid">
          {/* Left Content */}
          <div className="hero-text">
            {/* Logo */}
            <div className="hero-logo">
              <div className="hero-logo-circle">
                <span>L</span>
              </div>
              <span className="hero-brand">LORDAN</span>
            </div>

            <h1 className="hero-title">
              Private AI Thinking Companion
            </h1>
            <p className="hero-subtitle">
              Your dedicated, private, and secure AI-powered thinking partner.
            </p>
            <div className="hero-buttons">
              <button className="hero-button hero-button-primary">
                Get Started
              </button>
              <button className="hero-button hero-button-secondary">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Content - Image/Phone Mockup */}
          <div className="hero-image">
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="phone-logo">
                  <span>L</span>
                </div>
                <h2 className="phone-title">Welcome to Lordan</h2>
                <p className="phone-text">
                  Your AI thinking companion is ready to help you think better.
                </p>
                <button className="phone-button">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-indicator-inner">
          <div className="scroll-indicator-dot"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero