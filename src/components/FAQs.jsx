import React, { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "What is Lordan?",
      answer: "Lordan is an AI thinking companion designed to help you think through complex problems, organize your thoughts, and communicate with clarity and confidence. It's like having a personal thinking coach available 24/7."
    },
    {
      question: "How does Lordan protect my privacy?",
      answer: "Lordan uses end-to-end encryption to protect your conversations. Your data is never shared with third parties, and you have complete control over your data. You can export, delete, or manage your data at any time."
    },
    {
      question: "What makes Lordan different from other AI assistants?",
      answer: "Lordan is specifically designed for structured thinking and high-stakes decision-making. It helps you think through problems systematically, organize complex information, and communicate with confidence. It's built for professionals who need reliable thinking assistance."
    },
    {
      question: "Do I need to pay for Lordan?",
      answer: "Lordan offers both free and premium plans. The free plan includes basic features, while the premium plan includes unlimited chat, advanced prompts, voice conversations, and priority support."
    },
    {
      question: "Is Lordan available in my country?",
      answer: "Lordan is available in over 100 countries worldwide. Check our Premium section to see if your country is supported. We're continuously expanding our availability."
    },
    {
      question: "Can I use Lordan on my mobile device?",
      answer: "Yes! Lordan is fully responsive and works on all devices including smartphones, tablets, and desktops. You can access Lordan from any device with a web browser."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faqs" className="section" style={{ background: 'white' }}>
      <div className="section-content" style={{ maxWidth: '896px' }}>
        <div className="section-header">
          <h2 className="section-title" style={{ color: '#111827' }}>
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: '1.25rem', color: '#4b5563' }}>
            Find answers to common questions about Lordan
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '4rem' }}>
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                onClick={() => toggleFAQ(index)}
                className="faq-question"
              >
                <span>{faq.question}</span>
                <FiChevronDown 
                  style={{
                    fontSize: '20px',
                    color: '#4b5563',
                    transition: 'transform 0.3s',
                    transform: openIndex === index ? 'rotate(180deg)' : 'rotate(0deg)'
                  }}
                />
              </button>
              {openIndex === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQs