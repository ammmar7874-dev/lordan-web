import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Verify root element exists
const rootElement = document.getElementById('root')

if (!rootElement) {
  console.error('Root element not found!')
  document.body.innerHTML = '<h1 style="padding: 20px; color: red; font-family: Arial, sans-serif; background: #000; color: #fff;">Error: Root element not found!</h1>'
} else {
  try {
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  } catch (error) {
    console.error('Error rendering App:', error)
    rootElement.innerHTML = `
      <div style="padding: 20px; color: red; font-family: Arial, sans-serif; background: #000; color: #fff; min-height: 100vh;">
        <h1>Error Rendering App</h1>
        <p><strong>Error:</strong> ${error.message}</p>
        <pre style="background: #1a1a1a; padding: 20px; border-radius: 5px; overflow: auto; color: #fff;">${error.stack}</pre>
        <button onclick="window.location.reload()" style="padding: 10px 20px; margin-top: 20px; background: #3b82f6; color: white; border: none; border-radius: 5px; cursor: pointer;">
          Reload Page
        </button>
      </div>
    `
  }
}
