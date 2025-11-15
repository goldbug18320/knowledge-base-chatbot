import { useState } from 'react'
import Chatbot from './components/Chatbot'
import './App.css'

function App() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false)

  const toggleChatbot = () => {
    setIsChatbotOpen(!isChatbotOpen)
  }

  return (
    <div className="App">
      <div className="main-content">
        <h1>Welcome to My Website</h1>
        <p>This is a simple website with a chatbot assistant.</p>
        <p>Click the button below to open the Knowledge Base Assistant.</p>
        
        <button 
          className="chatbot-toggle-btn"
          onClick={toggleChatbot}
        >
          {isChatbotOpen ? 'Close Chat' : 'Open Chat'}
        </button>
      </div>
      
      {isChatbotOpen && (
        <Chatbot onClose={() => setIsChatbotOpen(false)} />
      )}
    </div>
  )
}

export default App