import React from 'react'
import { FiCheck } from 'react-icons/fi'

const Premium = () => {
  const premiumFeatures = [
    "Unlimited Chat",
    "Advanced Prompts",
    "Voice Conversations",
    "Multi-lingual Support",
    "Priority Support"
  ]

  // Sample countries for flags (simplified representation)
  const countries = [
    "US", "BR", "DE", "FR", "TR", "KR", "JP", "SA", "IN", "CN",
    "GB", "MX", "ES", "IT", "RU", "CA", "AU", "AR", "ID", "TH"
  ]

  return (
    <section id="premium" className="section section-light">
      <div className="section-content">
        <div className="section-header">
          <h2 className="section-title">
            Lordan Premium
          </h2>
          <p className="section-description">
            Unlock the full potential of Lordan with Premium. Get access to advanced features, 
            unlimited usage, and priority support. Experience thinking assistance at its best.
          </p>
        </div>

        <div className="premium-grid">
          {/* Left - Premium App Screen */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="phone-mockup" style={{ maxWidth: '350px' }}>
              <div className="phone-screen" style={{ minHeight: '600px', height: 'auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'white' }}>Unlock Premium Features</h3>
                  <p style={{ color: '#dbeafe', fontSize: '0.875rem' }}>Get the full Lordan experience</p>
                </div>
                <button className="phone-button" style={{ marginBottom: '2rem', width: '100%' }}>
                  Go Premium
                </button>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {premiumFeatures.map((feature, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '24px', height: '24px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <FiCheck style={{ color: '#2563eb', fontSize: '16px' }} />
                      </div>
                      <span style={{ color: 'white' }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Flags Grid */}
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '1.5rem' }}>
              Available Worldwide
            </h3>
            <p style={{ color: '#4b5563', marginBottom: '2rem', lineHeight: '1.6' }}>
              Lordan Premium is available in over 100 countries. Join users from around the world 
              who are using Lordan to think better and communicate with confidence.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
              {countries.map((country, index) => (
                <div
                  key={index}
                  style={{
                    aspectRatio: '16/9',
                    background: 'linear-gradient(to bottom right, #60a5fa, #2563eb)',
                    borderRadius: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                    transition: 'box-shadow 0.2s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)'}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)'}
                >
                  <span style={{ color: 'white', fontWeight: 'bold', fontSize: '0.875rem' }}>{country}</span>
                </div>
              ))}
            </div>
            <button className="button button-primary">
              Start Premium Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Premium