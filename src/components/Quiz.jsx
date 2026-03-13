import { useState } from 'react'
import { generateQuiz } from '../services/openai'
import { BookOpen, Loader, RotateCcw, CheckCircle, XCircle } from 'lucide-react'

function Quiz({ extractedText }) {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)

  const handleGenerate = async () => {
    if (!extractedText) return
    setLoading(true)
    setError('')
    setQuestions([])
    setSelected({})
    setSubmitted(false)
    setScore(0)
    try {
      const result = await generateQuiz(extractedText)
      setQuestions(result)
    } catch (err) {
      setError('Failed to generate quiz. Please try again.')
    }
    setLoading(false)
  }

  const handleSelect = (qIndex, option) => {
    if (submitted) return
    setSelected((prev) => ({ ...prev, [qIndex]: option }))
  }

  const handleSubmit = () => {
    let correct = 0
    questions.forEach((q, i) => {
      if (selected[i] && selected[i].startsWith(q.correct)) correct++
    })
    setScore(correct)
    setSubmitted(true)
  }

  const handleRetry = () => {
    setSelected({})
    setSubmitted(false)
    setScore(0)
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
            <BookOpen size={24} className="text-purple-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Quiz Mode</h2>
            <p className="text-gray-400 text-sm">Test your knowledge with AI generated questions</p>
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
            <><RotateCcw size={16} />{questions.length ? 'New Quiz' : 'Generate Quiz'}</>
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
          <p className="text-white font-medium">Generating quiz questions...</p>
          <p className="text-gray-400 text-sm mt-1">AI is creating questions from your document</p>
        </div>
      )}

      {/* Score Banner */}
      {submitted && (
        <div className={`rounded-xl p-6 text-center border ${
          score === questions.length
            ? 'bg-green-500/10 border-green-500/30'
            : score >= questions.length / 2
            ? 'bg-yellow-500/10 border-yellow-500/30'
            : 'bg-red-500/10 border-red-500/30'
        }`}>
          <div className="text-5xl mb-2">
            {score === questions.length ? '🏆' : score >= questions.length / 2 ? '👍' : '📚'}
          </div>
          <h3 className="text-2xl font-bold text-white">
            {score} / {questions.length} Correct
          </h3>
          <p className="text-gray-400 mt-1">
            {score === questions.length
              ? 'Perfect score! Amazing!'
              : score >= questions.length / 2
              ? 'Good job! Keep studying!'
              : 'Keep practicing, you got this!'}
          </p>
          <button
            onClick={handleRetry}
            className="mt-4 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Questions */}
      {questions.length > 0 && !loading && (
        <div className="space-y-5">
          {questions.map((q, qIndex) => (
            <div key={qIndex} className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">

              {/* Question */}
              <div className="flex items-start gap-3">
                <span className="bg-purple-600/20 text-purple-400 text-xs font-bold px-2.5 py-1 rounded-full min-w-fit">
                  Q{qIndex + 1}
                </span>
                <p className="text-white font-medium">{q.question}</p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 gap-2 ml-8">
                {q.options.map((option, oIndex) => {
                  const isSelected = selected[qIndex] === option
                  const isCorrect = option.startsWith(q.correct)
                  let style = 'border-gray-700 hover:border-purple-500 hover:bg-purple-500/5'

                  if (submitted) {
                    if (isCorrect) style = 'border-green-500 bg-green-500/10'
                    else if (isSelected && !isCorrect) style = 'border-red-500 bg-red-500/10'
                    else style = 'border-gray-800 opacity-50'
                  } else if (isSelected) {
                    style = 'border-purple-500 bg-purple-500/10'
                  }

                  return (
                    <button
                      key={oIndex}
                      onClick={() => handleSelect(qIndex, option)}
                      className={`flex items-center justify-between text-left px-4 py-3 rounded-xl border text-sm transition-all ${style}`}
                    >
                      <span className="text-gray-200">{option}</span>
                      {submitted && isCorrect && <CheckCircle size={18} className="text-green-400 shrink-0" />}
                      {submitted && isSelected && !isCorrect && <XCircle size={18} className="text-red-400 shrink-0" />}
                    </button>
                  )
                })}
              </div>

            </div>
          ))}

          {/* Submit Button */}
          {!submitted && (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(selected).length !== questions.length}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-colors"
            >
              {Object.keys(selected).length === questions.length
                ? 'Submit Quiz ✓'
                : `Answer all questions to submit (${Object.keys(selected).length}/${questions.length})`}
            </button>
          )}
        </div>
      )}

      {/* Empty State */}
      {!questions.length && !loading && (
        <div className="bg-gray-900 border border-gray-700 border-dashed rounded-xl p-16 text-center">
          <div className="text-4xl mb-3">❓</div>
          <p className="text-white font-medium">Click Generate Quiz to start</p>
          <p className="text-gray-400 text-sm mt-1">AI will create multiple choice questions</p>
        </div>
      )}

    </div>
  )
}

export default Quiz