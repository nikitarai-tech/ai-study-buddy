import { useState } from 'react'
import { generateSummary } from '../services/openai'
import { FileText, Loader, AlertCircle } from 'lucide-react'

function Summary({ extractedText }) {
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!extractedText) return
    setLoading(true)
    setError('')
    setSummary('')
    try {
      const result = await generateSummary(extractedText)
      setSummary(result)
    } catch (err) {
      setError('Failed to generate summary. Check your API key.')
    }
    setLoading(false)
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
            <FileText size={24} className="text-purple-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Smart Summary</h2>
            <p className="text-gray-400 text-sm">AI generated summary of your document</p>
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
        >
          {loading ? (
            <>
              <Loader size={16} className="animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Summary'
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl p-4">
          <AlertCircle size={20} className="text-red-400" />
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-white font-medium">AI is reading your document...</p>
          <p className="text-gray-400 text-sm mt-1">This takes about 10 seconds</p>
        </div>
      )}

      {/* Summary Result */}
      {summary && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h3 className="text-purple-400 font-semibold mb-4 text-sm uppercase tracking-wide">
            AI Summary
          </h3>
          <div className="text-gray-200 leading-relaxed whitespace-pre-wrap">
            {summary}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!summary && !loading && (
        <div className="bg-gray-900 border border-gray-700 border-dashed rounded-xl p-16 text-center">
          <div className="text-4xl mb-3">📝</div>
          <p className="text-white font-medium">Click Generate Summary to start</p>
          <p className="text-gray-400 text-sm mt-1">AI will summarize your entire document</p>
        </div>
      )}

    </div>
  )
}

export default Summary