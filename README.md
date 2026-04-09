# SEC Someshwar College — Chat Assistant

A multilingual AI chatbot for SEC Someshwar College supporting English, Hindi, and Marathi.

---

## 🚀 Deploy to Vercel (Free) — Step by Step

### Step 1 — Get your Anthropic API Key
1. Go to https://console.anthropic.com
2. Sign up or log in
3. Click "API Keys" → "Create Key"
4. Copy the key (starts with `sk-ant-...`)

### Step 2 — Upload project to GitHub
1. Go to https://github.com and sign up (free)
2. Click "New repository" → name it `sec-chatbot` → Create
3. Upload all project files (drag and drop or use GitHub Desktop)

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com and sign up with your GitHub account
2. Click "Add New Project"
3. Select your `sec-chatbot` repository → Click "Import"
4. Before clicking Deploy, go to "Environment Variables" section
5. Add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: paste your API key here
6. Click "Deploy"
7. Wait 1-2 minutes — your chatbot is LIVE!

### Step 4 — Access your chatbot
- Vercel gives you a free URL like: `https://sec-chatbot.vercel.app`
- Share this URL with students and visitors!

---

## 💻 Run Locally (for testing)

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local
# Edit .env.local and add your API key

# 3. Start the dev server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
sec-chatbot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.js      ← Secure API handler (server-side)
│   ├── layout.js             ← App layout
│   └── page.js               ← Chat UI
├── .env.example              ← Copy to .env.local with your API key
├── .gitignore
├── next.config.js
└── package.json
```

---

## 🔒 Security Note
Your API key is stored in `.env.local` and used **only on the server side**.
It is never exposed to the browser. The `.gitignore` ensures it's never uploaded to GitHub.

---

## 🌐 Embed on College Website
Add this iframe to any page on your college website:
```html
<iframe 
  src="https://your-vercel-url.vercel.app" 
  width="100%" 
  height="650px" 
  frameborder="0"
  style="border-radius: 16px;">
</iframe>
```
