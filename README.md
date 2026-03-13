# 🧠 AI Study Buddy

> Turn any PDF into flashcards, quizzes, summaries and more using AI

![AI Study Buddy](https://img.shields.io/badge/React-18-blue?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5-412991?logo=openai)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel)

## 🔗 Live Demo
👉 **[https://ai-study-buddy-lac.vercel.app](https://ai-study-buddy-lac.vercel.app)**

---

## 📌 What It Does

AI Study Buddy is a full-stack AI web application that helps students
study smarter. Upload any PDF document and the app automatically generates:

- 📝 **Smart Summary** — Key points and takeaways in seconds
- 🃏 **Flashcards** — Auto-generated question & answer pairs
- ❓ **Quiz Mode** — Multiple choice questions with instant scoring
- 💬 **Chat with Document** — Ask anything about your PDF

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 + Vite | Frontend framework |
| Tailwind CSS | Styling |
| OpenAI GPT-3.5 | AI features |
| PDF.js | PDF text extraction |
| React Dropzone | File upload |
| Lucide React | Icons |
| Vercel | Deployment |

---

## ✨ Features

- 🔒 Tabs lock until PDF is uploaded
- 📱 Fully responsive — works on mobile
- ⚡ Fast PDF text extraction
- 🎨 Beautiful dark theme with purple accents
- 🔄 Regenerate any feature with one click
- 💾 Environment variables for API key security

---

## 🚀 Run Locally

### Prerequisites
- Node.js 18+
- OpenAI API key from [platform.openai.com](https://platform.openai.com)

### Installation
```bash
# Clone the repo
git clone https://github.com/nikitarai-tech/ai-study-buddy.git

# Go into the folder
cd ai-study-buddy

# Install dependencies
npm install

# Create .env file
echo "VITE_OPENAI_API_KEY=your_key_here" > .env

# Start the app
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 📁 Project Structure
```
ai-study-buddy/
│
├── src/
│   ├── components/
│   │   ├── FileUpload.jsx    ← PDF drag & drop upload
│   │   ├── Summary.jsx       ← AI summary feature
│   │   ├── Flashcards.jsx    ← Flip card feature
│   │   ├── Quiz.jsx          ← Multiple choice quiz
│   │   └── Chat.jsx          ← Chat with document
│   │
│   ├── services/
│   │   └── openai.js         ← All OpenAI API calls
│   │
│   ├── App.jsx               ← Main app + navigation
│   └── main.jsx              ← Entry point
│
├── .env                      ← API key (never commit!)
└── package.json
```

---

## 🧠 How It Works
```
User uploads PDF
      ↓
PDF.js extracts all text
      ↓
Text sent to OpenAI API with a prompt
      ↓
AI returns summary / flashcards / quiz / chat
      ↓
React displays results beautifully
```

---

## 🔐 Security

- API key stored in `.env` file
- `.env` added to `.gitignore`
- Key never exposed in frontend bundle

---

## 🙋 Author

**Nikita Rai**
- GitHub: [@nikitarai-tech](https://github.com/nikitarai-tech)
- Live App: [ai-study-buddy-lac.vercel.app](https://ai-study-buddy-lac.vercel.app)

---

## 📄 License
MIT License — feel free to use and modify!
