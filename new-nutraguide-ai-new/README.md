# NutriGuide AI 🌿

**Clinically-guided infant nutrition assistant powered by Google Gemini AI.**

A production-ready React SPA with a full landing page and a deep multi-turn AI chat interface, deployable on Vercel in minutes.

---

## ✨ Features

- **Full landing page** matching the clinical design brief
- **Multi-turn AI chat** with persistent conversation history (Gemini 2.0 Flash)
- **Deep system prompt** with pediatric nutrition expertise (0–24 months)
- **5 question categories** with 20 quick-start prompts
- Markdown rendering for structured AI responses
- Copy-to-clipboard on AI messages
- Typing indicator with "Consulting clinical guidelines…" animation
- Mobile-responsive sidebar + chat layout
- Error handling for API failures, quota limits, safety filters
- Scroll-to-bottom button for long conversations
- Zero backend — all API calls happen client-side

---

## 🚀 Local Setup

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/nutraguide-ai.git
cd nutraguide-ai
npm install
```

### 2. Get a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Click **"Get API key"** → **"Create API key"**
4. Copy the key

### 3. Create your .env file

```bash
cp .env.example .env
```

Edit `.env` and paste your key:
```
VITE_GEMINI_API_KEY=AIzaSy...your_actual_key_here
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## ☁️ Deploy to Vercel

### Option A: GitHub + Vercel (recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial NutriGuide AI"
   git remote add origin https://github.com/YOUR_USERNAME/nutraguide-ai.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com) → **"New Project"**
   - Import your GitHub repo
   - Framework: **Vite** (auto-detected)
   - Leave build settings as-is

3. **Add Environment Variable**
   - In Vercel project settings → **"Environment Variables"**
   - Name: `VITE_GEMINI_API_KEY`
   - Value: Your Gemini API key
   - Apply to: Production, Preview, Development

4. **Deploy** → Click "Deploy" and you're live! 🎉

### Option B: Vercel CLI

```bash
npm install -g vercel
vercel
# Follow prompts, then:
vercel env add VITE_GEMINI_API_KEY
vercel --prod
```

---

## 📁 Project Structure

```
nutraguide-ai/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navbar with mobile menu
│   │   ├── LandingPage.jsx     # Full landing page with all sections
│   │   └── ChatInterface.jsx   # Multi-turn AI chat (main feature)
│   ├── App.jsx                 # Root component, view routing
│   ├── index.css               # Tailwind + custom styles
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json                 # SPA routing rewrites
└── vite.config.js
```

---

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_GEMINI_API_KEY` | ✅ Yes | Google AI Studio API key |

---

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **@google/generative-ai** SDK (Gemini 2.0 Flash)
- **lucide-react** icons
- **Vercel** for hosting

---

## ⚠️ Medical Disclaimer

NutriGuide AI is strictly educational. It provides nutritional guidance and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult your pediatrician for decisions about your baby's health.

---

## 📄 License

MIT
