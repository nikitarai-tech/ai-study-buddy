import { useState } from 'react'
import FileUpload from './components/FileUpload'
import Summary from './components/Summary'
import Flashcards from './components/Flashcards'
import Quiz from './components/Quiz'
import Chat from './components/Chat'
import { BookOpen, FileText, Brain, MessageCircle, Upload } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('upload')
  const [extractedText, setExtractedText] = useState('')
  const [fileName, setFileName] = useState('')

  const tabs = [
    { id: 'upload', label: 'Upload', icon: Upload },
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'flashcards', label: 'Flashcards', icon: Brain },
    { id: 'quiz', label: 'Quiz', icon: BookOpen },
    { id: 'chat', label: 'Chat', icon: MessageCircle },
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 p-2 rounded-lg">
              <Brain size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">AI Study Buddy</h1>
              <p className="text-gray-400 text-xs hidden sm:block">Turn any PDF into flashcards, quizzes & summaries</p>
            </div>
          </div>

          {/* PDF Badge */}
          {extractedText && (
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 text-xs font-medium truncate max-w-32">
                {fileName || 'PDF Ready'}
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-gray-900 border-b border-gray-800 sticky top-16 z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isLocked = tab.id !== 'upload' && !extractedText
              return (
                <button
                  key={tab.id}
                  onClick={() => !isLocked && setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-400'
                      : isLocked
                      ? 'border-transparent text-gray-600 cursor-not-allowed'
                      : 'border-transparent text-gray-400 hover:text-gray-200'
                  }`}
                >
                  <Icon size={15} />
                  {tab.label}
                  {isLocked && <span className="text-xs">🔒</span>}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'upload' && (
          <FileUpload
            setExtractedText={setExtractedText}
            setActiveTab={setActiveTab}
            setFileName={setFileName}
            fileName={fileName}
          />
        )}
        {activeTab === 'summary' && <Summary extractedText={extractedText} />}
        {activeTab === 'flashcards' && <Flashcards extractedText={extractedText} />}
        {activeTab === 'quiz' && <Quiz extractedText={extractedText} />}
        {activeTab === 'chat' && <Chat extractedText={extractedText} />}
      </main>

    </div>
  )
}

export default App