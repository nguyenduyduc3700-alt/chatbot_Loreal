'use client'

import { useEffect, useState } from 'react'

export default function ChatbotButton() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)

    // Load Botpress chatbot script
    const script = document.createElement('script')
    script.src = 'https://cdn.botpress.cloud/webchat/v3.5/shareable.html?configUrl=https://files.bpcontent.cloud/2026/01/29/00/20260129000232-7FEPJ10P.json'
    script.type = 'text/javascript'
    script.async = true
    document.body.appendChild(script)

    return () => {
      // Cleanup: remove script if component unmounts
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [])

  const handleChatClick = () => {
    // Dispatch event to toggle Botpress widget
    const event = new CustomEvent('bp-toggle')
    window.dispatchEvent(event)
    
    // Also try alternative method - look for Botpress container
    const botpressContainer = document.querySelector('[data-testid="bp-web-widget-container"]')
    if (botpressContainer) {
      botpressContainer.click()
    }
  }

  if (!isMounted) return null

  return (
    <>
      {/* Floating Chat Button */}
      <button 
        onClick={handleChatClick}
        className="fixed bottom-6 right-6 bg-accent text-accent-foreground rounded-full w-16 h-16 shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center text-2xl z-50 hover:bg-accent/90 font-semibold border-2 border-accent-foreground/10"
        title="Chat với trợ lý AI L'Oréal - Tư vấn chăm sóc da & tóc"
        aria-label="Mở trò chuyện với AI"
      >
        💬
      </button>

      {/* Botpress Chat Container - Will be populated by the script */}
      <div id="bp-web-widget-container" />
    </>
  )
}
