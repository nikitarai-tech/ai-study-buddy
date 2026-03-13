import { useState } from 'react'
import { generateFlashcards } from '../services/openai'
import { Brain, Loader, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'

function Flashcards({ extractedText }) {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const handleGenerate = async () => {
    if (!extractedText) return
    setLoading(true)
    setError('')
    setCards([])
    setCurrentIndex(0)
    setFlipped(false)
    try {
      const result = await generateFlashcards(extractedText)
      setCards(result)
    } catch (err) {
      setError('Failed to generate flashcards. Please try again.')
    }
    setLoading(false)
  }

  const nextCard = () => {
    setFlipped(false)
    setTimeout(() => setCurrentIndex((i) => (i + 1) % cards.length), 150)
  }

  const prevCard = () => {
    setFlipped(false)
    setTimeout(() => setCurrentIndex((i) => (i - 1 + cards.length) % cards.length), 150)
  }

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
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-purple-600/20 p-2 rounded-lg">
            <Brain size={24} className="text-purple-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Flashcards</h2>
            <p className="text-gray-400 text-sm">Click card to reveal answer</p>
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
        >
          {loading ? (
            <><Loader size={16} className="animate-spin" />Generating...</>
          ) : (
            <><RotateCcw size={16} />{cards.length ? 'Regenerate' : 'Generate Flashcards'}</>
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-white font-medium">Generating flashcards...</p>
          <p className="text-gray-400 text-sm mt-1">AI is creating Q&A pairs from your document</p>
        </div>
      )}

      {/* Flashcard */}
      {cards.length > 0 && !loading && (
        <div className="space-y-6">

          {/* Progress */}
          <div className="flex items-center justify-between text-sm text-gray-400">
            <span>Card {currentIndex + 1} of {cards.length}</span>
            <span>{flipped ? '✅ Answer revealed' : '👆 Click to flip'}</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-800 rounded-full h-1.5">
            <div
              className="bg-purple-500 h-1.5 rounded-full transition-all"
              style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
            />
          </div>

          {/* Card */}
          <div
            onClick={() => setFlipped(!flipped)}
            className="cursor-pointer bg-gray-900 border border-gray-700 hover:border-purple-500 rounded-2xl p-10 text-center min-h-64 flex flex-col items-center justify-center transition-all"
          >
            {!flipped ? (
              <div className="space-y-4">
                <span className="bg-purple-600/20 text-purple-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                  Question
                </span>
                <p className="text-white text-xl font-medium leading-relaxed">
                  {cards[currentIndex].question}
                </p>
                <p className="text-gray-500 text-sm">Click to see answer</p>
              </div>
            ) : (
              <div className="space-y-4">
                <span className="bg-green-600/20 text-green-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
                  Answer
                </span>
                <p className="text-white text-xl font-medium leading-relaxed">
                  {cards[currentIndex].answer}
                </p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prevCard}
              className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-xl transition-colors"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="flex gap-2">
              {cards.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setFlipped(false); setCurrentIndex(i) }}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === currentIndex ? 'bg-purple-500' : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextCard}
              className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-xl transition-colors"
            >
              <ChevronRight size={22} />
            </button>
          </div>

        </div>
      )}

      {/* Empty State */}
      {!cards.length && !loading && (
        <div className="bg-gray-900 border border-gray-700 border-dashed rounded-xl p-16 text-center">
          <div className="text-4xl mb-3">🃏</div>
          <p className="text-white font-medium">Click Generate Flashcards to start</p>
          <p className="text-gray-400 text-sm mt-1">AI will create question & answer pairs</p>
        </div>
      )}

    </div>
  )
}

export default Flashcards