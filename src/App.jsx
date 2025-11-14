import React, { useState, useEffect } from 'react'
import { FiSun, FiMoon } from 'react-icons/fi'
import logoImage from './images/Logo-01-768x292.webp'
import professionalsImage from './images/professionals-with-phone.webp'
import appImage1 from './images/app image 1.webp'
import appImage2 from './images/app image 2.webp'
import appImage3 from './images/app image 3.webp'
import premiumScreenImage from './images/apppremium s creen.webp'
import girlWithPhoneImage from './images/girl_with_phone.webp'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLightTheme, setIsLightTheme] = useState(false) // Default to dark theme

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Apply theme to body
  useEffect(() => {
    document.body.style.background = isLightTheme ? '#f8fafc' : '#000000'
    document.body.style.color = isLightTheme ? '#1e293b' : '#ffffff'
  }, [isLightTheme])

  // Handle hash navigation - smooth scroll to sections
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1)
      if (hash) {
        setTimeout(() => {
          const element = document.getElementById(hash)
          if (element) {
            // Smooth scroll to section
            const navHeight = 80
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
            const offsetPosition = elementPosition - navHeight
            
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            })
          }
        }, 50)
      }
    }

    // Handle initial hash on page load
    if (window.location.hash) {
      handleHashChange()
    }
    
    // Handle hash changes
    window.addEventListener('hashchange', handleHashChange)
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const AnimatedSection = ({ id, children }) => {
    return (
      <div
        id={id}
        style={{
          opacity: 1, // Always fully visible - NO ANIMATION
          transform: 'translateY(0)', // Always at final position - NO ANIMATION
          minHeight: '100px'
        }}
      >
        {children}
      </div>
    )
  }

  return (
    <div style={{ 
      margin: 0, 
      padding: 0, 
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      background: isLightTheme ? '#f8fafc' : '#000000',
      color: isLightTheme ? '#1e293b' : '#ffffff',
      transition: 'background 0.3s ease, color 0.3s ease'
    }}>
      {/* Animated Navbar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled
          ? (isLightTheme ? 'rgba(255, 255, 255, 0.98)' : 'rgba(0, 0, 0, 0.98)')
          : (isLightTheme ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)'),
        backdropFilter: 'blur(20px)',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: isScrolled ? '0 4px 20px rgba(59, 130, 246, 0.3)' : 'none',
        transition: 'all 0.3s ease',
        borderBottom: isScrolled ? (isLightTheme ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid rgba(59, 130, 246, 0.2)') : '1px solid transparent'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px',
          animation: 'fadeInDown 0.8s ease-out'
        }}>
          <img 
            src={logoImage} 
            alt="LORDAN Logo"
            style={{
              height: '50px',
              width: 'auto',
              cursor: 'pointer',
              transition: 'transform 0.3s ease',
              filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.5))'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onError={(e) => {
              // Fallback if image doesn't load
              e.target.style.display = 'none'
            }}
          />
        </div>
        <div style={{ 
          display: 'flex', 
          gap: '30px', 
          alignItems: 'center',
          animation: 'fadeInDown 0.8s ease-out 0.2s',
          animationFillMode: 'both'
        }}>
          {[
            { name: 'Home', id: 'home' },
            { name: 'Features', id: 'features' },
            { name: 'Premium', id: 'premium' },
            { name: 'How It Works', id: 'how-it-works' },
            { name: 'FAQs', id: 'faqs' }
          ].map((item, index) => (
            <a 
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault()
                const element = document.getElementById(item.id)
                if (element) {
                  // Scroll to element
                  setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    // Force visibility after scroll
                    setTimeout(() => {
                      const sectionDiv = element.querySelector('[data-animate]') || element
                      if (sectionDiv) {
                        sectionDiv.style.opacity = '1'
                        sectionDiv.style.transform = 'translateY(0)'
                      }
                    }, 100)
                  }, 10)
                }
              }}
              style={{ 
                color: isLightTheme ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.8)', 
                textDecoration: 'none', 
                fontSize: '16px', 
                fontWeight: '500',
                position: 'relative',
                transition: 'all 0.3s ease',
                padding: '5px 0'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#60a5fa'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isLightTheme ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.8)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {item.name}
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '0%',
                height: '2px',
                background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                transition: 'width 0.3s ease'
              }}></span>
            </a>
          ))}
          <button
            onClick={() => setIsLightTheme(!isLightTheme)}
            style={{
              background: isLightTheme ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              borderRadius: '50%',
              width: '45px',
              height: '45px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              color: isLightTheme ? '#f59e0b' : '#fbbf24',
              fontSize: '22px',
              marginRight: '10px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1) rotate(15deg)'
              e.currentTarget.style.background = isLightTheme ? 'rgba(0, 0, 0, 0.15)' : 'rgba(255, 255, 255, 0.15)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
              e.currentTarget.style.background = isLightTheme ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'
            }}
            title={isLightTheme ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {isLightTheme ? <FiMoon /> : <FiSun />}
          </button>
          <button style={{
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            color: 'white',
            padding: '12px 28px',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '16px',
            boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)'
            e.currentTarget.style.boxShadow = '0 6px 25px rgba(59, 130, 246, 0.6)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)'
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.4)'
          }}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section - Animated Dark Blue/Black Background */}
      <section id="home" style={{
        minHeight: '100vh',
        background: isLightTheme
          ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 30%, #cbd5e1 60%, #f8fafc 100%)'
          : 'linear-gradient(135deg, #000000 0%, #0f172a 30%, #1e293b 60%, #000000 100%)',
        padding: '120px 40px 80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated Background Particles */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)
          `,
          animation: 'float 20s ease-in-out infinite'
        }}></div>
        
        <div style={{
          maxWidth: '1400px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          <div style={{ 
            color: isLightTheme ? '#1e293b' : 'white',
            animation: 'fadeInLeft 1s ease-out',
            position: 'relative',
            zIndex: 1
          }}>
            <h1 style={{
              fontSize: '72px',
              fontWeight: 'bold',
              marginBottom: '30px',
              lineHeight: '1.1',
              backgroundImage: isLightTheme
                ? 'linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #8b5cf6 100%)'
                : 'linear-gradient(135deg, #ffffff 0%, #60a5fa 50%, #a78bfa 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: isLightTheme ? '#1e293b' : '#ffffff',
              textShadow: isLightTheme 
                ? 'none' 
                : '0 0 40px rgba(59, 130, 246, 0.5), 0 0 80px rgba(139, 92, 246, 0.3)',
              animation: isLightTheme ? 'none' : 'glow 3s ease-in-out infinite',
              display: 'inline-block',
              width: '100%',
              transition: 'background-image 0.3s ease, text-shadow 0.3s ease',
              margin: 0,
              padding: 0,
              border: 'none',
              outline: 'none'
            }}>
              Private AI Thinking Companion
            </h1>
            <p style={{
              fontSize: '24px',
              marginBottom: '40px',
              color: isLightTheme ? 'rgba(30, 41, 59, 0.9)' : 'rgba(255, 255, 255, 0.9)',
              lineHeight: '1.8',
              animation: 'fadeInUp 1s ease-out 0.3s',
              animationFillMode: 'both'
            }}>
              Unlock clarity, refine your thoughts, and communicate with confidence. 
              Your private AI companion for deeper thinking.
            </p>
            <div style={{ 
              display: 'flex', 
              gap: '20px',
              animation: 'fadeInUp 1s ease-out 0.6s',
              animationFillMode: 'both'
            }}>
              <button style={{
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                color: 'white',
                padding: '18px 36px',
                border: 'none',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 8px 30px rgba(59, 130, 246, 0.5)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)'
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(59, 130, 246, 0.7)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(59, 130, 246, 0.5)'
              }}
              >
                Get Started
              </button>
              <button style={{
                background: 'transparent',
                color: isLightTheme ? '#1e293b' : 'white',
                padding: '18px 36px',
                border: isLightTheme ? '2px solid rgba(30, 41, 59, 0.5)' : '2px solid rgba(59, 130, 246, 0.5)',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#3b82f6'
                e.currentTarget.style.background = isLightTheme ? 'rgba(30, 41, 59, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                e.currentTarget.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.5)' : 'rgba(59, 130, 246, 0.5)'
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
              >
                Learn More
              </button>
            </div>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            animation: 'fadeInRight 1s ease-out 0.3s',
            animationFillMode: 'both'
          }}>
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '600px',
              height: '700px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              perspective: '1000px',
              animation: 'fadeInRight 1s ease-out 0.3s',
              animationFillMode: 'both',
              minHeight: '600px'
            }}>
              {/* Floating Particles Background */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    width: `${20 + i * 10}px`,
                    height: `${20 + i * 10}px`,
                    background: `radial-gradient(circle, rgba(59, 130, 246, ${0.3 - i * 0.05}), transparent)`,
                    borderRadius: '50%',
                    left: `${20 + i * 15}%`,
                    top: `${10 + i * 12}%`,
                    filter: 'blur(2px)',
                    animation: `float ${8 + i * 2}s ease-in-out infinite`,
                    animationDelay: `${i * 0.5}s`,
                    zIndex: 1
                  }}
                />
              ))}

              {/* Main Phone Container with 3D Effect */}
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '600px',
                height: '700px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                perspective: '1000px'
              }}>
                {/* Outer Glow Rings */}
                <div style={{
                  position: 'absolute',
                  width: '450px',
                  height: '750px',
                  borderRadius: '60px',
                  background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))',
                  filter: 'blur(30px)',
                  animation: 'pulse 4s ease-in-out infinite',
                  zIndex: 1
                }}></div>

                <div style={{
                  position: 'absolute',
                  width: '400px',
                  height: '700px',
                  borderRadius: '55px',
                  background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent)',
                  filter: 'blur(20px)',
                  animation: 'pulse 3s ease-in-out infinite 0.5s',
                  zIndex: 2
                }}></div>

                {/* Modern Phone Frame with Glassmorphism */}
                <div style={{
                  position: 'relative',
                  width: '340px',
                  height: '680px',
                  background: isLightTheme ? 'linear-gradient(145deg, #e2e8f0, #f8fafc)' : 'linear-gradient(145deg, #1a1a1a, #0a0a0a)',
                  borderRadius: '55px',
                  padding: '8px',
                  boxShadow: `
                    0 0 0 1px ${isLightTheme ? 'rgba(30, 41, 59, 0.3)' : 'rgba(59, 130, 246, 0.3)'},
                    0 20px 60px ${isLightTheme ? 'rgba(0, 0, 0, 0.2)' : 'rgba(0, 0, 0, 0.8)'},
                    0 0 80px ${isLightTheme ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.2)'},
                    inset 0 0 30px ${isLightTheme ? 'rgba(0, 0, 0, 0.1)' : 'rgba(0, 0, 0, 0.5)'}
                  `,
                  transform: 'rotateY(-5deg) rotateX(2deg)',
                  transformStyle: 'preserve-3d',
                  animation: 'floatPhone 8s ease-in-out infinite',
                  zIndex: 3,
                  transition: 'transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'rotateY(-2deg) rotateX(1deg) scale(1.02)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'rotateY(-5deg) rotateX(2deg) scale(1)'
                }}
                >
                  {/* Screen Bezel */}
                  <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '47px',
                    overflow: 'hidden',
                    background: isLightTheme ? '#f0f4f8' : '#000000',
                    position: 'relative',
                    border: isLightTheme ? '1px solid rgba(30, 41, 59, 0.1)' : '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    {/* Notch */}
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: '140px',
                      height: '28px',
                      background: isLightTheme ? '#f8fafc' : '#000000',
                      borderRadius: '0 0 20px 20px',
                      zIndex: 10,
                      border: isLightTheme 
                        ? '1px solid rgba(0, 0, 0, 0.1)'
                        : '1px solid rgba(255, 255, 255, 0.1)',
                      borderTop: 'none'
                    }}></div>

                    {/* Screen Content */}
                    <div style={{
                      width: '100%',
                      height: '100%',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      background: isLightTheme
                        ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)'
                        : 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)'
                    }}>
                      {/* Logo at Top */}
                      <div style={{
                        padding: '45px 15px 10px',
                        marginTop: '8px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 5,
                        background: isLightTheme
                          ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.4) 0%, transparent 100%)'
                          : 'linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, transparent 100%)'
                      }}>
                        <img 
                          src={logoImage} 
                          alt="LORDAN Logo"
                          style={{
                            height: '35px',
                            width: 'auto',
                            filter: isLightTheme 
                              ? 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.4))'
                              : 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.6))'
                          }}
                          onError={(e) => {
                            e.target.style.display = 'none'
                          }}
                        />
                      </div>

                      {/* Image Container */}
                      <div style={{
                        flex: 1,
                        position: 'relative',
                        overflow: 'hidden',
                        margin: '0 10px'
                      }}>
                        <img 
                          src={girlWithPhoneImage} 
                          alt="Professional with Lordan app"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            objectPosition: 'center',
                            filter: isLightTheme 
                              ? 'brightness(0.95) contrast(1.1)'
                              : 'brightness(1.05) contrast(1.1)'
                          }}
                          onError={(e) => {
                            e.target.style.display = 'none'
                            e.target.parentElement.style.background = isLightTheme
                              ? 'linear-gradient(135deg, #f8fafc, #e2e8f0)'
                              : 'linear-gradient(135deg, #0f172a, #1e293b)'
                          }}
                        />
                      </div>

                      {/* Details at Bottom */}
                      <div style={{
                        padding: '15px 20px 25px',
                        background: isLightTheme
                          ? 'linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.9) 100%)'
                          : 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.7) 100%)',
                        zIndex: 5
                      }}>
                        <h3 style={{
                          fontSize: '18px',
                          fontWeight: 'bold',
                          color: isLightTheme ? '#1e293b' : '#ffffff',
                          marginBottom: '8px',
                          textAlign: 'center',
                          background: isLightTheme
                            ? 'linear-gradient(135deg, #1e293b, #3b82f6, #8b5cf6)'
                            : 'linear-gradient(135deg, #ffffff, #60a5fa)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text'
                        }}>
                          Private AI Thinking Companion
                        </h3>
                        <p style={{
                          fontSize: '12px',
                          color: isLightTheme ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.7)',
                          textAlign: 'center',
                          lineHeight: '1.5',
                          marginBottom: '12px'
                        }}>
                          Unlock clarity, refine your thoughts, and communicate with confidence.
                        </p>
                        <div style={{
                          display: 'flex',
                          gap: '8px',
                          justifyContent: 'center',
                          flexWrap: 'wrap'
                        }}>
                          <span style={{
                            fontSize: '10px',
                            padding: '4px 8px',
                            background: isLightTheme
                              ? 'rgba(59, 130, 246, 0.15)'
                              : 'rgba(59, 130, 246, 0.2)',
                            borderRadius: '12px',
                            color: isLightTheme ? '#3b82f6' : '#60a5fa',
                            border: isLightTheme
                              ? '1px solid rgba(59, 130, 246, 0.3)'
                              : '1px solid rgba(59, 130, 246, 0.3)'
                          }}>PRIVATE</span>
                          <span style={{
                            fontSize: '10px',
                            padding: '4px 8px',
                            background: isLightTheme
                              ? 'rgba(59, 130, 246, 0.15)'
                              : 'rgba(59, 130, 246, 0.2)',
                            borderRadius: '12px',
                            color: isLightTheme ? '#3b82f6' : '#60a5fa',
                            border: isLightTheme
                              ? '1px solid rgba(59, 130, 246, 0.3)'
                              : '1px solid rgba(59, 130, 246, 0.3)'
                          }}>SECURE</span>
                          <span style={{
                            fontSize: '10px',
                            padding: '4px 8px',
                            background: isLightTheme
                              ? 'rgba(59, 130, 246, 0.15)'
                              : 'rgba(59, 130, 246, 0.2)',
                            borderRadius: '12px',
                            color: isLightTheme ? '#3b82f6' : '#60a5fa',
                            border: isLightTheme
                              ? '1px solid rgba(59, 130, 246, 0.3)'
                              : '1px solid rgba(59, 130, 246, 0.3)'
                          }}>AI-POWERED</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating UI Elements */}
                <div style={{
                  position: 'absolute',
                  top: '10%',
                  right: '-10%',
                  width: '80px',
                  height: '80px',
                  background: isLightTheme ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.1), rgba(51, 65, 85, 0.1))' : 'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3))',
                  borderRadius: '20px',
                  backdropFilter: 'blur(10px)',
                  border: isLightTheme ? '1px solid rgba(30, 41, 59, 0.1)' : '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  boxShadow: isLightTheme ? '0 10px 30px rgba(30, 41, 59, 0.2)' : '0 10px 30px rgba(59, 130, 246, 0.3)',
                  animation: 'float 6s ease-in-out infinite',
                  zIndex: 4,
                  color: isLightTheme ? '#1e293b' : '#ffffff'
                }}>
                  ✨
                </div>

                <div style={{
                  position: 'absolute',
                  bottom: '15%',
                  left: '-8%',
                  width: '60px',
                  height: '60px',
                  background: isLightTheme ? 'linear-gradient(135deg, rgba(51, 65, 85, 0.1), rgba(30, 41, 59, 0.1))' : 'linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(59, 130, 246, 0.3))',
                  borderRadius: '50%',
                  backdropFilter: 'blur(10px)',
                  border: isLightTheme ? '1px solid rgba(30, 41, 59, 0.1)' : '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  boxShadow: isLightTheme ? '0 10px 30px rgba(51, 65, 85, 0.2)' : '0 10px 30px rgba(139, 92, 246, 0.3)',
                  animation: 'float 7s ease-in-out infinite 1s',
                  zIndex: 4,
                  color: isLightTheme ? '#1e293b' : '#ffffff'
                }}>
                  🚀
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section - Animated */}
      <AnimatedSection id="intro">
        <section style={{
          background: isLightTheme
            ? 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)'
            : 'linear-gradient(180deg, #000000 0%, #0f172a 100%)',
          padding: '120px 40px',
          borderTop: isLightTheme ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid rgba(59, 130, 246, 0.1)'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <h2 style={{
              fontSize: '56px',
              fontWeight: 'bold',
              marginBottom: '30px',
              background: isLightTheme
                ? 'linear-gradient(135deg, #1e293b, #3b82f6, #8b5cf6)'
                : 'linear-gradient(135deg, #ffffff, #60a5fa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: isLightTheme ? '#1e293b' : '#ffffff'
            }}>
              THE FIRST AI THINKING COMPANION
            </h2>
            <p style={{
              fontSize: '22px',
              color: isLightTheme ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
              marginBottom: '80px',
              maxWidth: '1000px',
              margin: '0 auto 80px',
              lineHeight: '1.8'
            }}>
              A revolutionary AI companion designed to elevate your thinking, enhance your communication, 
              and unlock your full cognitive potential.
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '40px',
              marginTop: '60px'
            }}>
              {[
                {
                  title: 'Next Generation AI for Structured Thinking',
                  desc: 'Transform complex ideas into clear, structured thoughts. Organize information, develop insights, and communicate with precision.'
                },
                {
                  title: 'Enhance How You Think and Communicate',
                  desc: 'Elevate your cognitive abilities with AI-powered tools for brainstorming, problem-solving, and decision-making.'
                }
              ].map((card, index) => (
                <div 
                  key={index}
                  style={{
                    background: isLightTheme ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(240, 244, 248, 0.8))' : 'linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.8))',
                    padding: '50px',
                    borderRadius: '20px',
                    boxShadow: isLightTheme ? '0 8px 30px rgba(0, 0, 0, 0.1)' : '0 8px 30px rgba(0, 0, 0, 0.5)',
                    border: isLightTheme ? '1px solid rgba(30, 41, 59, 0.1)' : '1px solid rgba(59, 130, 246, 0.2)',
                    textAlign: 'left',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)'
                    e.currentTarget.style.boxShadow = isLightTheme ? '0 15px 50px rgba(0, 0, 0, 0.2)' : '0 15px 50px rgba(59, 130, 246, 0.4)'
                    e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.3)' : 'rgba(59, 130, 246, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = isLightTheme ? '0 8px 30px rgba(0, 0, 0, 0.1)' : '0 8px 30px rgba(0, 0, 0, 0.5)'
                    e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.1)' : 'rgba(59, 130, 246, 0.2)'
                  }}
                >
                  <h3 style={{
                    fontSize: '28px',
                    fontWeight: 'bold',
                    marginBottom: '20px',
                    color: isLightTheme ? '#1e293b' : '#ffffff',
                    lineHeight: '1.3'
                  }}>
                    {card.title}
                  </h3>
                  <p style={{
                    fontSize: '18px',
                    color: isLightTheme ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.6)',
                    lineHeight: '1.8'
                  }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* How Lordan Works - Animated */}
      <AnimatedSection id="how-it-works">
        <section style={{
          background: isLightTheme
            ? 'linear-gradient(180deg, #e2e8f0 0%, #f8fafc 100%)'
            : 'linear-gradient(180deg, #0f172a 0%, #000000 100%)',
          padding: '120px 40px',
          borderTop: isLightTheme ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid rgba(59, 130, 246, 0.1)'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <h2 style={{
              fontSize: '56px',
              fontWeight: 'bold',
              marginBottom: '30px',
              background: isLightTheme
                ? 'linear-gradient(135deg, #1e293b, #3b82f6, #8b5cf6)'
                : 'linear-gradient(135deg, #ffffff, #ffffff, #ffffff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: isLightTheme ? '#1e293b' : '#ffffff'
            }}>
              How Lordan Works Differently
            </h2>
            <p style={{
              fontSize: '20px',
              color: isLightTheme ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
              maxWidth: '900px',
              margin: '0 auto',
              lineHeight: '1.8'
            }}>
              Lordan doesn't just answer questions—it helps you think deeper, structure your thoughts, 
              and develop insights through intelligent cognitive scaffolding.
            </p>
          </div>
        </section>
      </AnimatedSection>

      {/* Built for High-Stakes Thinking - Professionals with Phone */}
      <AnimatedSection id="high-stakes">
        <section style={{
          background: isLightTheme ? 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)' : 'linear-gradient(180deg, #000000 0%, #0f172a 100%)',
          padding: '120px 40px',
          borderTop: isLightTheme ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid rgba(59, 130, 246, 0.1)'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center'
          }}>
            <div>
              <img 
                src={professionalsImage} 
                alt="Professionals using Lordan"
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '20px',
                  boxShadow: isLightTheme ? '0 20px 60px rgba(0, 0, 0, 0.1)' : '0 20px 60px rgba(59, 130, 246, 0.3)',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            </div>
            <div>
              <h2 style={{
                fontSize: '56px',
                fontWeight: 'bold',
                marginBottom: '30px',
                background: isLightTheme
                  ? 'linear-gradient(135deg, #1e293b, #3b82f6, #8b5cf6)'
                  : 'linear-gradient(135deg, #ffffff, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: '1.2',
                color: isLightTheme ? '#1e293b' : '#ffffff'
              }}>
                Built for High-Stakes Thinking
              </h2>
              <p style={{
                fontSize: '20px',
                color: isLightTheme ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                lineHeight: '1.8',
                marginBottom: '30px'
              }}>
                Designed for professionals who need clear thinking and precise communication in critical situations. 
                Whether you're a doctor, lawyer, business leader, or academic, Lordan helps you think better.
              </p>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
              }}>
                {[
                  { title: 'Truly Private', desc: 'Your conversations are encrypted and completely private.' },
                  { title: 'Built for Depth', desc: 'Facilitate deep, structured thinking and complex problem-solving.' },
                  { title: 'Guided Yet Personal', desc: 'A personalized thinking companion that adapts to your needs.' }
                ].map((item, index) => (
                  <div 
                    key={index}
                    style={{
                      background: isLightTheme ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(240, 244, 248, 0.8))' : 'linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.8))',
                      padding: '25px',
                      borderRadius: '15px',
                      border: isLightTheme ? '1px solid rgba(30, 41, 59, 0.1)' : '1px solid rgba(59, 130, 246, 0.2)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.3)' : 'rgba(59, 130, 246, 0.5)'
                      e.currentTarget.style.transform = 'translateX(10px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.1)' : 'rgba(59, 130, 246, 0.2)'
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    <h3 style={{
                      fontSize: '22px',
                      fontWeight: 'bold',
                      marginBottom: '10px',
                      color: isLightTheme ? '#1e293b' : '#ffffff'
                    }}>
                      {item.title}
                    </h3>
                    <p style={{
                      fontSize: '16px',
                      color: isLightTheme ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.6)',
                      lineHeight: '1.6'
                    }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* App Screenshots Section */}
      <AnimatedSection id="app-screenshots">
        <section style={{
          background: isLightTheme
            ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)'
            : 'linear-gradient(135deg, #000000 0%, #0f172a 50%, #1e293b 100%)',
          padding: '120px 40px',
          borderTop: isLightTheme ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid rgba(59, 130, 246, 0.1)'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <h2 style={{
              fontSize: '56px',
              fontWeight: 'bold',
              marginBottom: '20px',
              background: isLightTheme
                ? 'linear-gradient(135deg, #1e293b, #3b82f6, #8b5cf6)'
                : 'linear-gradient(135deg, #ffffff, #ffffff, #ffffff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: isLightTheme ? '#1e293b' : '#ffffff'
            }}>
              Experience Lordan
            </h2>
            <p style={{
              fontSize: '22px',
              marginBottom: '80px',
              color: isLightTheme ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
              maxWidth: '800px',
              margin: '0 auto 80px'
            }}>
              See how Lordan works across different screens and features.
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '40px',
              marginTop: '60px'
            }}>
              {[
                { image: appImage1, title: 'Welcome Screen' },
                { image: appImage2, title: 'Topics & Categories' },
                { image: appImage3, title: 'Chat Interface' }
              ].map((screenshot, index) => (
                <div 
                  key={index}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    animation: `fadeInUp 0.8s ease-out ${index * 0.2}s`,
                    animationFillMode: 'both'
                  }}
                >
                  <div style={{
                    width: '280px',
                    height: '560px',
                    background: isLightTheme ? '#e2e8f0' : '#000000',
                    borderRadius: '35px',
                    padding: '15px',
                    boxShadow: isLightTheme ? '0 20px 60px rgba(0, 0, 0, 0.1)' : '0 20px 60px rgba(59, 130, 246, 0.4)',
                    marginBottom: '30px',
                    transition: 'transform 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px) scale(1.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0) scale(1)'}
                  >
                    <div style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '25px',
                      overflow: 'hidden',
                      background: isLightTheme ? '#cbd5e1' : '#1e293b'
                    }}>
                      <img 
                        src={screenshot.image}
                        alt={screenshot.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.parentElement.style.background = isLightTheme ? 'linear-gradient(135deg, #cbd5e1, #e2e8f0)' : 'linear-gradient(135deg, #1e293b, #334155)'
                        }}
                      />
                    </div>
                  </div>
                  <h3 style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: isLightTheme ? '#1e293b' : '#ffffff',
                    marginTop: '20px'
                  }}>
                    {screenshot.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Features Section - Animated Dark Blue Background */}
      <section id="features" style={{
        background: isLightTheme
          ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)'
          : 'linear-gradient(135deg, #000000 0%, #0f172a 50%, #1e293b 100%)',
        padding: '120px 40px',
        borderTop: isLightTheme ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid rgba(59, 130, 246, 0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: isLightTheme
            ? 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 70%)'
            : 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
          animation: 'pulse 8s ease-in-out infinite'
        }}></div>
        
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          <h2 style={{
            fontSize: '56px',
            fontWeight: 'bold',
            marginBottom: '20px',
            color: isLightTheme ? '#1e293b' : '#ffffff',
            textShadow: isLightTheme ? 'none' : '0 0 30px rgba(59, 130, 246, 0.5)',
            background: isLightTheme
              ? 'linear-gradient(135deg, #1e293b, #3b82f6, #8b5cf6)'
              : 'none',
            WebkitBackgroundClip: isLightTheme ? 'text' : 'none',
            WebkitTextFillColor: isLightTheme ? 'transparent' : 'inherit',
            backgroundClip: isLightTheme ? 'text' : 'none'
          }}>
            Lordan Features
          </h2>
          <p style={{
            fontSize: '22px',
            marginBottom: '80px',
            color: isLightTheme ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
            maxWidth: '800px',
            margin: '0 auto 80px'
          }}>
            Powerful features designed to transform how you think, communicate, and solve problems.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '30px'
          }}>
            {[
              { title: 'Private AI Chat', desc: 'End-to-end encrypted conversations. Your thoughts remain completely private and secure.' },
              { title: 'Structured Thinking', desc: 'Organize complex ideas into clear, logical structures with AI-powered frameworks.' },
              { title: 'Personalized Insights', desc: 'Get tailored insights and recommendations based on your thinking patterns.' },
              { title: 'Smart Prompts', desc: 'Advanced prompts that guide your thinking process and unlock new perspectives.' },
              { title: 'Multilingual Support', desc: 'Communicate seamlessly in multiple languages with native-level understanding.' },
              { title: 'Secure Storage', desc: 'Your data is encrypted and stored securely in your private vault.' }
            ].map((feature, index) => (
              <div 
                key={index}
                style={{
                  background: isLightTheme ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(240, 244, 248, 0.9))' : 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.9))',
                  padding: '40px',
                  borderRadius: '20px',
                  boxShadow: isLightTheme ? '0 8px 30px rgba(0, 0, 0, 0.1)' : '0 8px 30px rgba(0, 0, 0, 0.5)',
                  border: isLightTheme ? '1px solid rgba(30, 41, 59, 0.1)' : '1px solid rgba(59, 130, 246, 0.2)',
                  textAlign: 'left',
                  transition: 'all 0.4s ease',
                  cursor: 'pointer',
                  animation: `fadeInUp 0.8s ease-out ${index * 0.1}s`,
                  animationFillMode: 'both'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'
                  e.currentTarget.style.boxShadow = isLightTheme ? '0 15px 50px rgba(0, 0, 0, 0.2)' : '0 15px 50px rgba(59, 130, 246, 0.5)'
                  e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.3)' : 'rgba(59, 130, 246, 0.6)'
                  e.currentTarget.style.background = isLightTheme ? 'linear-gradient(135deg, rgba(240, 244, 248, 0.95), rgba(226, 232, 240, 0.95))' : 'linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(51, 65, 85, 0.95))'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)'
                  e.currentTarget.style.boxShadow = isLightTheme ? '0 8px 30px rgba(0, 0, 0, 0.1)' : '0 8px 30px rgba(0, 0, 0, 0.5)'
                  e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.1)' : 'rgba(59, 130, 246, 0.2)'
                  e.currentTarget.style.background = isLightTheme ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(240, 244, 248, 0.9))' : 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.9))'
                }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '25px',
                  boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
                  fontSize: '28px'
                }}>
                  {['💬', '🧠', '💡', '⚡', '🌐', '🔒'][index]}
                </div>
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  marginBottom: '15px',
                  color: isLightTheme ? '#1e293b' : '#ffffff'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  fontSize: '16px',
                  color: isLightTheme ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.6)',
                  lineHeight: '1.7'
                }}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Section - Animated */}
      <AnimatedSection id="premium">
        <section style={{
          background: isLightTheme ? 'linear-gradient(180deg, #e2e8f0 0%, #f8fafc 100%)' : 'linear-gradient(180deg, #000000 0%, #0f172a 100%)',
          padding: '120px 40px',
          borderTop: isLightTheme ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid rgba(59, 130, 246, 0.1)'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '350px',
                height: '700px',
                background: isLightTheme ? '#f0f4f8' : '#000000',
                borderRadius: '45px',
                padding: '25px',
                boxShadow: isLightTheme ? '0 25px 80px rgba(0, 0, 0, 0.1)' : '0 25px 80px rgba(139, 92, 246, 0.4)',
                animation: 'floatPhone 6s ease-in-out infinite',
                transition: 'transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '35px',
                  overflow: 'hidden',
                  background: isLightTheme ? '#cbd5e1' : '#1e293b',
                  position: 'relative'
                }}>
                  <img 
                    src={premiumScreenImage}
                    alt="Lordan Premium Screen"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      // Fallback to gradient if image doesn't load
                      e.target.style.display = 'none'
                      e.target.parentElement.style.background = isLightTheme ? 'linear-gradient(135deg, #cbd5e1, #e2e8f0)' : 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                    }}
                  />
                </div>
              </div>
            </div>
            <div>
              <h2 style={{
                fontSize: '56px',
                fontWeight: 'bold',
                marginBottom: '30px',
                background: isLightTheme
                  ? 'linear-gradient(135deg, #1e293b, #3b82f6, #8b5cf6)'
                  : 'linear-gradient(135deg, #ffffff, #60a5fa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: isLightTheme ? '#1e293b' : '#ffffff'
              }}>
                Lordan Premium
              </h2>
              <p style={{
                fontSize: '20px',
                color: isLightTheme ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                lineHeight: '1.8',
                marginBottom: '50px'
              }}>
                Unlock the full potential of Lordan with premium features, unlimited usage, 
                priority support, and exclusive tools for professionals.
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: '15px',
                marginBottom: '40px'
              }}>
                {[
                  { code: 'US', countryCode: 'us' },
                  { code: 'UK', countryCode: 'gb' },
                  { code: 'FR', countryCode: 'fr' },
                  { code: 'DE', countryCode: 'de' },
                  { code: 'JP', countryCode: 'jp' },
                  { code: 'CN', countryCode: 'cn' },
                  { code: 'KR', countryCode: 'kr' },
                  { code: 'BR', countryCode: 'br' },
                  { code: 'MX', countryCode: 'mx' },
                  { code: 'TR', countryCode: 'tr' },
                  { code: 'SA', countryCode: 'sa' },
                  { code: 'IN', countryCode: 'in' },
                  { code: 'AU', countryCode: 'au' },
                  { code: 'CA', countryCode: 'ca' },
                  { code: 'IT', countryCode: 'it' }
                ].map((country, index) => (
                  <div 
                    key={index}
                    style={{
                      aspectRatio: '1/1',
                      background: isLightTheme ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.1), rgba(51, 65, 85, 0.1))' : 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isLightTheme ? '0 4px 15px rgba(0, 0, 0, 0.1)' : '0 4px 15px rgba(59, 130, 246, 0.2)',
                      border: isLightTheme ? '2px solid rgba(30, 41, 59, 0.2)' : '2px solid rgba(59, 130, 246, 0.3)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      animation: `fadeIn 0.5s ease-out ${index * 0.05}s`,
                      animationFillMode: 'both',
                      backdropFilter: 'blur(10px)',
                      overflow: 'hidden',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.15) rotate(5deg)'
                      e.currentTarget.style.boxShadow = isLightTheme ? '0 8px 25px rgba(0, 0, 0, 0.2)' : '0 8px 25px rgba(59, 130, 246, 0.6)'
                      e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.4)' : 'rgba(59, 130, 246, 0.6)'
                      e.currentTarget.style.background = isLightTheme ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.2), rgba(51, 65, 85, 0.2))' : 'linear-gradient(135deg, rgba(59, 130, 246, 0.4), rgba(139, 92, 246, 0.4))'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
                      e.currentTarget.style.boxShadow = isLightTheme ? '0 4px 15px rgba(0, 0, 0, 0.1)' : '0 4px 15px rgba(59, 130, 246, 0.2)'
                      e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.2)' : 'rgba(59, 130, 246, 0.3)'
                      e.currentTarget.style.background = isLightTheme ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.1), rgba(51, 65, 85, 0.1))' : 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))'
                    }}
                    title={country.code}
                  >
                    <img 
                      src={`https://flagcdn.com/w160/${country.countryCode}.png`}
                      alt={`${country.code} flag`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '10px'
                      }}
                      onError={(e) => {
                        // Fallback to gradient if flag doesn't load
                        e.target.style.display = 'none'
                        const parent = e.target.parentElement
                        if (parent) {
                          parent.style.background = isLightTheme ? 'linear-gradient(135deg, #cbd5e1, #e2e8f0)' : 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                          parent.style.display = 'flex'
                          parent.style.alignItems = 'center'
                          parent.style.justifyContent = 'center'
                          parent.innerHTML = `<span style="color: ${isLightTheme ? '#1e293b' : 'white'}; font-weight: bold; font-size: 12px;">${country.code}</span>`
                        }
                      }}
                    />
                  </div>
                ))}
              </div>
              <button style={{
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                color: 'white',
                padding: '18px 36px',
                border: 'none',
                borderRadius: '12px',
                fontSize: '20px',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 8px 30px rgba(59, 130, 246, 0.5)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)'
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(59, 130, 246, 0.7)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(59, 130, 246, 0.5)'
              }}
              >
                Start Premium Trial
              </button>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* FAQs Section - Animated */}
      <AnimatedSection id="faqs">
        <section style={{
          background: isLightTheme ? 'linear-gradient(180deg, #e2e8f0 0%, #f8fafc 100%)' : 'linear-gradient(180deg, #0f172a 0%, #000000 100%)',
          padding: '120px 40px',
          borderTop: isLightTheme ? '1px solid rgba(59, 130, 246, 0.2)' : '1px solid rgba(59, 130, 246, 0.1)'
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <h2 style={{
              fontSize: '56px',
              fontWeight: 'bold',
              marginBottom: '60px',
              background: isLightTheme
                ? 'linear-gradient(135deg, #1e293b, #3b82f6, #8b5cf6)'
                : 'linear-gradient(135deg, #ffffff, #60a5fa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: isLightTheme ? '#1e293b' : '#ffffff'
            }}>
              Frequently Asked Questions
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '20px',
              maxWidth: '900px',
              margin: '0 auto'
            }}>
              {[
                { q: 'What is Lordan?', a: 'Lordan is an AI thinking companion designed to help you think through complex problems, organize your thoughts, and communicate with clarity and confidence.' },
                { q: 'How does Lordan ensure privacy?', a: 'Lordan uses end-to-end encryption to protect your conversations. Your data is never shared with third parties, and you have complete control over your data.' },
                { q: 'What makes Lordan different?', a: 'Lordan focuses on structured thinking and cognitive scaffolding, helping you think deeper rather than just generating text responses.' },
                { q: 'Is Lordan suitable for students?', a: 'Yes! Lordan is perfect for students who want to improve their thinking, organize ideas, and communicate more effectively.' },
                { q: 'Can I use Lordan on mobile?', a: 'Yes, Lordan is fully responsive and works on all devices including smartphones, tablets, and desktops.' }
              ].map((faq, index) => (
                <div 
                  key={index}
                  style={{
                    background: isLightTheme ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(240, 244, 248, 0.9))' : 'linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.8))',
                    padding: '30px',
                    borderRadius: '15px',
                    boxShadow: isLightTheme ? '0 4px 20px rgba(0, 0, 0, 0.1)' : '0 4px 20px rgba(0, 0, 0, 0.5)',
                    border: isLightTheme ? '1px solid rgba(30, 41, 59, 0.1)' : '1px solid rgba(59, 130, 246, 0.2)',
                    textAlign: 'left',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)'
                    e.currentTarget.style.boxShadow = isLightTheme ? '0 8px 30px rgba(0, 0, 0, 0.2)' : '0 8px 30px rgba(59, 130, 246, 0.5)'
                    e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.3)' : 'rgba(59, 130, 246, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = isLightTheme ? '0 4px 20px rgba(0, 0, 0, 0.1)' : '0 4px 20px rgba(0, 0, 0, 0.5)'
                    e.currentTarget.style.borderColor = isLightTheme ? 'rgba(30, 41, 59, 0.1)' : 'rgba(59, 130, 246, 0.2)'
                  }}
                >
                  <h3 style={{
                    fontSize: '22px',
                    fontWeight: 'bold',
                    marginBottom: '15px',
                    color: isLightTheme ? '#1e293b' : '#ffffff',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span>{faq.q}</span>
                    <span style={{ color: isLightTheme ? '#3b82f6' : '#60a5fa', fontSize: '24px' }}>▼</span>
                  </h3>
                  <p style={{
                    fontSize: '18px',
                    color: isLightTheme ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.6)',
                    lineHeight: '1.7'
                  }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Footer - Animated Dark Blue/Black */}
      <footer style={{
        background: isLightTheme ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' : 'linear-gradient(135deg, #000000 0%, #0f172a 100%)',
        padding: '80px 40px 40px',
        color: isLightTheme ? '#1e293b' : 'white',
        borderTop: isLightTheme ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid rgba(59, 130, 246, 0.2)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '15px',
            marginBottom: '40px',
            animation: 'fadeInUp 1s ease-out'
          }}>
            <img 
              src={logoImage} 
              alt="LORDAN Logo"
              style={{
                height: '60px',
                width: 'auto',
                filter: isLightTheme ? 'drop-shadow(0 0 20px rgba(30, 41, 59, 0.3))' : 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))',
                animation: 'pulse 2s infinite'
              }}
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '40px',
            marginBottom: '50px',
            flexWrap: 'wrap'
          }}>
            {['Home', 'Features', 'Premium', 'How It Works', 'FAQs', 'Contact'].map((link, index) => (
              <a 
                key={link}
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                style={{
                  color: isLightTheme ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.7)',
                  textDecoration: 'none',
                  fontSize: '16px',
                  transition: 'all 0.3s ease',
                  animation: `fadeIn 0.5s ease-out ${index * 0.1}s`,
                  animationFillMode: 'both'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#60a5fa'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = isLightTheme ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.7)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {link}
              </a>
            ))}
          </div>
          <div style={{
            borderTop: isLightTheme ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid rgba(59, 130, 246, 0.2)',
            paddingTop: '40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px'
          }}>
            <p style={{
              color: isLightTheme ? 'rgba(30, 41, 59, 0.5)' : 'rgba(255, 255, 255, 0.5)',
              fontSize: '14px'
            }}>
              © 2023 Lordan. All rights reserved.
            </p>
            <div style={{
              display: 'flex',
              gap: '30px'
            }}>
              <a href="#" style={{ color: isLightTheme ? 'rgba(30, 41, 59, 0.5)' : 'rgba(255, 255, 255, 0.5)', textDecoration: 'none', fontSize: '14px' }}>Privacy Policy</a>
              <a href="#" style={{ color: isLightTheme ? 'rgba(30, 41, 59, 0.5)' : 'rgba(255, 255, 255, 0.5)', textDecoration: 'none', fontSize: '14px' }}>Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Add CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 40px rgba(59, 130, 246, 0.8);
          }
        }

        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
          }
          50% {
            text-shadow: 0 0 40px rgba(59, 130, 246, 0.8), 0 0 60px rgba(139, 92, 246, 0.6);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes floatPhone {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(2deg);
          }
        }

        * {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  )
}

export default App