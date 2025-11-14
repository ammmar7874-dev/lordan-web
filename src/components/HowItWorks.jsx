import React from 'react'
import { FiLock, FiDatabase, FiBrain } from 'react-icons/fi'

const HowItWorks = () => {
  const features = [
    {
      icon: <FiLock />,
      title: "Truly Private",
      description: "Your thoughts and conversations are completely private. We use end-to-end encryption and never share your data with third parties. Your privacy is our top priority."
    },
    {
      icon: <FiDatabase />,
      title: "You Own Your Data",
      description: "All your data belongs to you. You can export, delete, or manage your data at any time. We believe in complete data ownership and transparency."
    },
    {
      icon: <FiBrain />,
      title: "AI That Understands Context",
      description: "Lordan understands the context of your conversations and provides thoughtful, relevant responses. It learns from your interactions to provide better assistance over time."
    }
  ]

  return (
    <section id="how-it-works" className="section section-light">
      <div className="section-content">
        <div className="section-header">
          <h2 className="section-title">
            How Lordan Works Differently
          </h2>
          <p className="section-description" style={{ marginBottom: '2rem' }}>
            Lordan is built with a unique approach to AI assistance. We focus on helping you think better, 
            not just providing answers. Our AI companion is designed to be your thinking partner, 
            helping you explore ideas, organize thoughts, and communicate with confidence.
          </p>
          <h3 style={{ fontSize: '1.875rem', fontWeight: 600, color: '#2563eb' }}>
            Lordan is built for high-stakes thinking.
          </h3>
        </div>

        <div className="card-grid">
          {features.map((feature, index) => (
            <div key={index} className="card">
              <div className="card-icon">
                {feature.icon}
              </div>
              <h4 className="card-title">
                {feature.title}
              </h4>
              <p className="card-description">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks