import React from 'react'
import { FiLock, FiLayers, FiUser } from 'react-icons/fi'

const HighStakesThinking = () => {
  const features = [
    {
      icon: <FiLock />,
      title: "Truly Private",
      description: "Your conversations are encrypted and completely private. We never access or store your data without your explicit permission. Your thoughts remain yours alone."
    },
    {
      icon: <FiLayers />,
      title: "Built for Depth",
      description: "Lordan is designed to help you think deeply about complex problems. It guides you through structured thinking processes, helping you explore multiple perspectives and develop well-reasoned conclusions."
    },
    {
      icon: <FiUser />,
      title: "Guided, Yet Personal",
      description: "While Lordan provides guidance and structure, it adapts to your thinking style and preferences. It's like having a personal thinking coach who understands how you work."
    }
  ]

  return (
    <section className="section section-light">
      <div className="section-content">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center' }}>
          {/* Right - Content */}
          <div>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              Built for High-Stakes Thinking
            </h2>
            <p style={{ fontSize: '1.25rem', color: '#4b5563', marginBottom: '2rem', lineHeight: '1.6' }}>
              Whether you're a doctor making critical decisions, a lawyer preparing a case, 
              a business leader strategizing, or a professional in any high-stakes field, 
              Lordan is designed to help you think more clearly and communicate with confidence.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {features.map((feature, index) => (
                <div key={index} className="card">
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div className="card-icon" style={{ marginTop: '0.25rem' }}>
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="card-title">
                        {feature.title}
                      </h4>
                      <p className="card-description">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HighStakesThinking