import React, { useState, useRef, useEffect } from 'react'
import Button from './Button'
import Input from './Input'

const Chatbot = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hello! Welcome to Million KM. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [step, setStep] = useState(0) // 0: greeting, 1: need, 2: brand, 3: info, 4: contact
  const [userData, setUserData] = useState({
    need: '',
    brand: '',
    name: '',
    phone: '',
    email: '',
  })
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const addMessage = (text, sender = 'bot') => {
    setMessages(prev => [...prev, {
      id: prev.length + 1,
      text,
      sender,
      timestamp: new Date(),
    }])
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    addMessage(input, 'user')
    processMessage(input)
    setInput('')
  }

  const processMessage = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    switch (step) {
      case 0: // Greeting - Ask what they need
        if (lowerMessage.includes('warranty') || lowerMessage.includes('check')) {
          addMessage('I understand you want to check a warranty. What type of service are you interested in?')
          addMessage('1️⃣ Warranty Check\n2️⃣ Maintenance Service\n3️⃣ General Inquiry')
          setStep(1)
        } else {
          addMessage('You can ask me about warranty checks, maintenance services, or general inquiries. What interests you?')
        }
        break

      case 1: // Need - Which service?
        if (lowerMessage.includes('1') || lowerMessage.includes('warranty')) {
          setUserData(prev => ({ ...prev, need: 'warranty' }))
          addMessage('Great! What vehicle brand do you own?')
          addMessage('Popular brands: Toyota, BMW, Audi, Mercedes, Honda, Ford, Hyundai, Kia')
          setStep(2)
        } else if (lowerMessage.includes('2') || lowerMessage.includes('maintenance')) {
          setUserData(prev => ({ ...prev, need: 'maintenance' }))
          addMessage('Perfect! What vehicle brand do you own?')
          addMessage('Popular brands: Toyota, BMW, Audi, Mercedes, Honda, Ford, Hyundai, Kia')
          setStep(2)
        } else if (lowerMessage.includes('3') || lowerMessage.includes('inquiry')) {
          setUserData(prev => ({ ...prev, need: 'inquiry' }))
          addMessage('I\'d be happy to help! What would you like to know?')
          setStep(3)
        } else {
          addMessage('Please select one of the options: 1, 2, or 3')
        }
        break

      case 2: // Brand selection
        setUserData(prev => ({ ...prev, brand: userMessage }))
        addMessage(`Great! ${userMessage} is an excellent choice. To proceed, I'll need some information. What's your name?`)
        setStep(3)
        break

      case 3: // Collect contact info
        if (!userData.name) {
          setUserData(prev => ({ ...prev, name: userMessage }))
          addMessage(`Nice to meet you, ${userMessage}! What's your phone number?`)
        } else if (!userData.phone) {
          setUserData(prev => ({ ...prev, phone: userMessage }))
          addMessage(`Thanks! And your email address?`)
        } else if (!userData.email) {
          setUserData(prev => ({ ...prev, email: userMessage }))
          addMessage(`Perfect! I've collected your information. Our team will contact you shortly to discuss ${userData.need} options for your ${userData.brand}.`)
          addMessage('Thank you for choosing Million KM! Is there anything else I can help you with?')
          setStep(4)
        }
        break

      case 4: // End conversation
        if (lowerMessage.includes('no') || lowerMessage.includes('thanks') || lowerMessage.includes('bye')) {
          addMessage('Thank you for contacting Million KM. Have a great day! 🚗')
          setTimeout(() => onClose(), 2000)
        } else {
          addMessage('How else can I help?')
        }
        break
    }
  }

  return (
    <div className={`fixed bottom-4 right-4 w-96 bg-primary border border-color-border rounded-2xl shadow-2xl transition-all z-50 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
      {/* Header */}
      <div className="bg-surface border-b border-color-border px-6 py-4 flex justify-between items-center rounded-t-2xl">
        <h3 className="font-bold text-text">Million KM Assistant</h3>
        <button
          onClick={onClose}
          className="text-text-muted hover:text-text transition-colors"
        >
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="h-96 overflow-y-auto flex flex-col space-y-4 p-6">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-4 py-2 rounded-lg whitespace-pre-line ${
              msg.sender === 'user'
                ? 'bg-accent text-primary'
                : 'bg-surface border border-color-border text-text'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="border-t border-color-border p-4 flex gap-2 rounded-b-2xl">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 bg-surface border border-color-border rounded-lg px-4 py-2 text-text placeholder-text-muted focus:outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="bg-accent text-primary px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Send
        </button>
      </form>
    </div>
  )
}

export { Chatbot }
export default Chatbot
