import React from 'react'

const AppScreenshots = () => {
  const screenshots = [
    {
      title: "Welcome Screen",
      screen: "welcome"
    },
    {
      title: "Topics & Categories",
      screen: "categories"
    },
    {
      title: "Chat Interface",
      screen: "chat"
    }
  ]

  return (
    <section className="section section-light">
      <div className="section-content">
        <div className="section-header">
          <h2 className="section-title">
            Experience Lordan
          </h2>
          <p className="section-description">
            See how Lordan works across different screens and features. 
            Each interface is designed to help you think better and communicate with confidence.
          </p>
        </div>

        <div className="card-grid" style={{ marginTop: '3rem' }}>
          {screenshots.map((screenshot, index) => (
            <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="phone-mockup" style={{ maxWidth: '300px' }}>
                <div className="phone-screen">
                  {screenshot.screen === "welcome" && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'white' }}>
                      <div className="phone-logo">
                        <span>L</span>
                      </div>
                      <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Welcome to Lordan</h3>
                      <button className="phone-button" style={{ marginTop: '1rem' }}>
                        Get Started
                      </button>
                    </div>
                  )}

                  {screenshot.screen === "categories" && (
                    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', color: 'white' }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Topics</h3>
                      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {['Brainstorm', 'Outline', 'Draft', 'Refine', 'Summarize', 'Translate', 'Analyze', 'Critique', 'Debate', 'Explain'].map((item, i) => (
                          <div
                            key={i}
                            style={{
                              background: 'rgba(255, 255, 255, 0.2)',
                              backdropFilter: 'blur(10px)',
                              borderRadius: '0.5rem',
                              padding: '0.75rem',
                              fontSize: '0.875rem'
                            }}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {screenshot.screen === "chat" && (
                    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', color: 'white' }}>
                      <div style={{ marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Chat</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {['New Chat', 'My Prompts', 'Settings', 'Help'].map((item, i) => (
                            <div
                              key={i}
                              style={{
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '0.5rem',
                                padding: '0.5rem',
                                fontSize: '0.875rem'
                              }}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div style={{ flex: 1, background: 'rgba(255, 255, 255, 0.1)', borderRadius: '0.5rem', padding: '1rem', marginTop: '1rem' }}>
                        <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.8)' }}>
                          Start a new conversation or continue an existing one...
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <p style={{ marginTop: '1rem', color: '#4b5563', fontWeight: 600 }}>{screenshot.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AppScreenshots