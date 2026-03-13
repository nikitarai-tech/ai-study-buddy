import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, CheckCircle, AlertCircle } from 'lucide-react'

function FileUpload({ setExtractedText, setActiveTab, setFileName, fileName }) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const extractTextFromPDF = async (file) => {
    setStatus('loading')
    setFileName(file.name)
    try {
      const pdfjsLib = await import('pdfjs-dist')
      const pdfVersion = pdfjsLib.version
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        `https://unpkg.com/pdfjs-dist@${pdfVersion}/build/pdf.worker.min.mjs`

      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      let fullText = ''
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const content = await page.getTextContent()
        const pageText = content.items.map((item) => item.str).join(' ')
        fullText += pageText + '\n'
      }

      if (!fullText.trim()) {
        setError('PDF appears to be empty or scanned image')
        setStatus('error')
        return
      }

      setExtractedText(fullText)
      setStatus('success')
    } catch (err) {
      console.error('PDF Error:', err)
      setStatus('error')
    }
  }

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0]
    if (file) extractTextFromPDF(file)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
  })

  return (
    <div className="space-y-8">

      {/* Hero Text */}
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-bold text-white">Study Smarter with AI</h2>
        <p className="text-gray-400 text-lg">Upload a PDF and instantly get summaries, flashcards, quizzes and more</p>
      </div>

      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-purple-500 bg-purple-500/10'
            : 'border-gray-700 hover:border-purple-500 hover:bg-gray-900'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div className="bg-purple-600/20 p-5 rounded-full">
            <Upload size={40} className="text-purple-400" />
          </div>
          {isDragActive ? (
            <p className="text-purple-400 text-xl font-medium">Drop your PDF here!</p>
          ) : (
            <>
              <p className="text-white text-xl font-medium">Drag & drop your PDF here</p>
              <p className="text-gray-400">or click to browse files</p>
              <span className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg text-sm font-medium">
                Choose PDF
              </span>
            </>
          )}
        </div>
      </div>

      {/* Status Messages */}
      {status === 'loading' && (
        <div className="flex items-center gap-3 bg-gray-900 border border-gray-700 rounded-xl p-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-500"></div>
          <div>
            <p className="text-white font-medium">Reading {fileName}...</p>
            <p className="text-gray-400 text-sm">Extracting text from your PDF</p>
          </div>
        </div>
      )}

      {status === 'success' && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle size={24} className="text-green-400" />
            <div>
              <p className="text-white font-medium">{fileName} uploaded successfully!</p>
              <p className="text-gray-400 text-sm">Your PDF is ready — choose a feature below</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {['summary', 'flashcards', 'quiz'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg text-sm font-medium capitalize transition-colors"
              >
                Go to {tab}
              </button>
            ))}
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl p-4">
          <AlertCircle size={24} className="text-red-400" />
          <div>
            <p className="text-white font-medium">Failed to read PDF</p>
            <p className="text-gray-400 text-sm">{error || 'Please try another PDF file'}</p>
          </div>
        </div>
      )}

      {/* Feature Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { title: 'Smart Summary', desc: 'Get key points in seconds', emoji: '📝' },
          { title: 'Flashcards', desc: 'Auto-generated Q&A cards', emoji: '🃏' },
          { title: 'Quiz Mode', desc: 'Test your knowledge', emoji: '❓' },
        ].map((card) => (
          <div key={card.title} className="bg-gray-900 border border-gray-800 rounded-xl p-5 text-center">
            <div className="text-3xl mb-3">{card.emoji}</div>
            <h3 className="text-white font-semibold">{card.title}</h3>
            <p className="text-gray-400 text-sm mt-1">{card.desc}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default FileUpload