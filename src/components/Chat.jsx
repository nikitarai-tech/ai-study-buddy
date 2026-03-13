import { useState, useRef, useEffect } from 'react'
import { chatWithDocument } from '../services/openai'
import { MessageCircle, Send, Loader } from 'lucide-react'

function Chat({ extractedText }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return
    const userMessage = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    setLoading(true)
    try {
      const history = messages.map((m) => ({ role: m.role, content: m.content }))
      const reply = await chatWithDocument(extractedText, userMessage, history)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: 'Sorry, I had trouble answering that. Please try again.'
      }])
    }
    setLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const suggestedQuestions = [
    'What is this document about?',
    'What are the key points?',
    'Summarize the main idea',
    'What should I remember most?'
  ]

  if (!extractedText) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">📄</div>
        <h2 className="text-xl font-bold text-white">No PDF uploaded yet</h2>
        <p className="text-gray-400 mt-2">Go to the Upload tab first</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-[75vh]">

      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-purple-600/20 p-2 rounded-lg">
          <MessageCircle size={24} className="text-purple-400" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Chat with Document</h2>
          <p className="text-gray-400 text-sm">Ask anything about your PDF</p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">

        {/* Welcome Message */}
        {messages.length === 0 && (
          <div className="space-y-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 max-w-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-purple-600 p-1 rounded-full">
                  <MessageCircle size={14} className="text-white" />
                </div>
                <span className="text-purple-400 text-sm font-medium">AI Assistant</span>
              </div>
              <p className="text-gray-200">
                Hi! I've read your document. Ask me anything about it and I'll answer based on the content! 📚
              </p>
            </div>

            {/* Suggested Questions */}
            <div>
              <p className="text-gray-500 text-sm mb-2">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => setInput(q)}
                    className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm px-3 py-1.5 rounded-full border border-gray-700 hover:border-purple-500 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-2xl rounded-2xl px-5 py-3 ${
              msg.role === 'user'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-900 border border-gray-800 text-gray-200'
            }`}>
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-2 mb-1">
                  <div className="bg-purple-600 p-0.5 rounded-full">
                    <MessageCircle size={12} className="text-white" />
                  </div>
                  <span className="text-purple-400 text-xs font-medium">AI Assistant</span>
                </div>
              )}
              <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          </div>
        ))}

        {/* Loading */}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl px-5 py-4">
              <div className="flex items-center gap-2">
                <Loader size={16} className="animate-spin text-purple-400" />
                <span className="text-gray-400 text-sm">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Box */}
      <div className="flex gap-3 bg-gray-900 border border-gray-700 rounded-2xl p-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about your document..."
          rows={1}
          className="flex-1 bg-transparent text-white placeholder-gray-500 resize-none outline-none text-sm leading-relaxed"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || loading}
          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white p-2 rounded-xl transition-colors shrink-0"
        >
          <Send size={18} />
        </button>
      </div>
      <p className="text-gray-600 text-xs text-center mt-2">Press Enter to send</p>

    </div>
  )
}

export default Chat