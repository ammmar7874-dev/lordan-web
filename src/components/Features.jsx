import React from 'react'
import { FiLock, FiMic, FiSettings, FiLightbulb, FiGlobe, FiStar } from 'react-icons/fi'

const Features = () => {
  const features = [
    {
      icon: <FiLock />,
      title: "Secure Private Chat",
      description: "All your conversations are encrypted and completely private. Your thoughts and ideas remain secure and confidential."
    },
    {
      icon: <FiMic />,
      title: "Continuous Voice Conversations",
      description: "Have natural voice conversations with Lordan. Speak naturally and get thoughtful responses in real-time."
    },
    {
      icon: <FiSettings />,
      title: "Demand-Driven Design",
      description: "Lordan is built based on user needs and feedback. Every feature is designed to help you think and communicate better."
    },
    {
      icon: <FiLightbulb />,
      title: "Smart Summary",
      description: "Get intelligent summaries of your conversations and thoughts. Quickly review key points and insights."
    },
    {
      icon: <FiGlobe />,
      title: "Multi-lingual Support",
      description: "Communicate with Lordan in multiple languages. Think and express yourself in the language you're most comfortable with."
    },
    {
      icon: <FiStar />,
      title: "Advanced Prompts",
      description: "Use advanced prompts to guide your thinking process. Customize prompts to match your specific needs and goals."
    }
  ]

  return (
    <section id="features" className="section section-dark">
      <div className="section-content">
        <div className="section-header">
          <h2 className="section-title">
            Lordan Features
          </h2>
          <p className="section-description">
            Discover the powerful features that make Lordan the perfect AI thinking companion. 
            Each feature is designed to help you think better, communicate clearly, and achieve your goals.
          </p>
        </div>

        <div className="card-grid" style={{ marginTop: '3rem' }}>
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

export default Features