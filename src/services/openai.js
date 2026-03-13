const apiKey = import.meta.env.VITE_OPENAI_API_KEY

export async function generateSummary(text) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an expert study assistant. Summarize the given text clearly and concisely.'
        },
        {
          role: 'user',
          content: `Please summarize this text into:
1. A 3-4 sentence overview
2. 5-7 key bullet points
3. 3 most important takeaways

Text: ${text.slice(0, 4000)}`
        }
      ],
      max_tokens: 1000
    })
  })
  const data = await response.json()
  return data.choices[0].message.content
}

export async function generateFlashcards(text) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a study assistant. Generate flashcards as valid JSON only. No extra text.'
        },
        {
          role: 'user',
          content: `Generate 8 flashcards from this text. 
Return ONLY a JSON array like this:
[{"question": "...", "answer": "..."}]

Text: ${text.slice(0, 4000)}`
        }
      ],
      max_tokens: 1500
    })
  })
  const data = await response.json()
  const content = data.choices[0].message.content
  const cleaned = content.replace(/```json|```/g, '').trim()
  return JSON.parse(cleaned)
}

export async function generateQuiz(text) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a study assistant. Generate quiz questions as valid JSON only. No extra text.'
        },
        {
          role: 'user',
          content: `Generate 5 multiple choice questions from this text.
Return ONLY a JSON array like this:
[{
  "question": "...",
  "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
  "correct": "A"
}]

Text: ${text.slice(0, 4000)}`
        }
      ],
      max_tokens: 1500
    })
  })
  const data = await response.json()
  const content = data.choices[0].message.content
  const cleaned = content.replace(/```json|```/g, '').trim()
  return JSON.parse(cleaned)
}

export async function chatWithDocument(text, question, history) {
  const messages = [
    {
      role: 'system',
      content: `You are a helpful study assistant. Answer questions based on this document: ${text.slice(0, 3000)}`
    },
    ...history,
    { role: 'user', content: question }
  ]

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages,
      max_tokens: 500
    })
  })
  const data = await response.json()
  return data.choices[0].message.content
}