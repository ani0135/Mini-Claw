# 🦞 Mini-Claw

Mini-Claw is a lightweight automation framework built in Node.js.

It demonstrates how workflow engines (like OpenClaw-style systems) work internally using:

- Skill-based architecture
- JSON workflow definitions
- Gmail API integration
- Groq LLM summarization
- Retry system
- Logging
- Cron scheduling

This project fetches your last 24 hours of Gmail emails, summarizes them using Groq, and emails the summary back to you.

---

# 📂 Project Structure

```
mini-claw/
 ├── core/
 │    ├── loader.js
 │    ├── logger.js
 │    ├── retry.js
 │    └── runner.js
 ├── skills/
 │    ├── gmail.fetch.js
 │    ├── groq.summarize.js
 │    └── gmail.send.js
 ├── workflows/
 │    └── daily-summary.json
 ├── logs/
 ├── generate-token.js
 ├── index.js
 ├── package.json
 ├── .gitignore
 ├── .env.example
 └── README.md
```

---

# 🚀 Installation

## 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/mini-claw.git
cd mini-claw
```

## 2️⃣ Install dependencies

```bash
npm install
```

---

# 🔐 Environment Setup

Create your environment file:

```bash
cp .env.example .env
```

Edit `.env`:

```
GROQ_API_KEY=your_actual_groq_api_key_here
```

Get your API key from:
https://console.groq.com

---

# 📧 Gmail OAuth Setup

## Step 1 — Create Google Cloud Project

1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable **Gmail API**
4. Go to **APIs & Services → Credentials**
5. Create **OAuth 2.0 Client ID**
6. Choose **Desktop App**
7. Download the JSON file

Rename it to:

```
gmail_credentials.json
```

Place it in the project root.

---

## Step 2 — Configure OAuth Consent Screen

1. Go to **APIs & Services → OAuth consent screen**
2. Keep app in **Testing mode**
3. Add your Gmail address under **Test Users**
4. Save

---

## Step 3 — Generate Token

Run:

```bash
npm run generate-token
```

It will print a Google authorization URL.

1. Open URL in your browser
2. Login
3. Click Allow
4. You will be redirected to:
   ```
   http://localhost/?code=XXXX
   ```
5. Copy the `code` value from the browser address bar
6. Paste it into the terminal

You should see:

```
✅ token.json generated successfully!
```

---

# ▶ Run the Workflow

Run manually:

```bash
npm start
```

OR

```bash
node index.js daily-summary
```

---

# ⚙️ What Happens Internally

1. `gmail.fetch` retrieves last 24h emails
2. `groq.summarize` summarizes them using Groq API
3. `gmail.send` emails the summary back to you
4. Logs are written to `/logs/app.log`

---

# 🧠 How the Framework Works

## Skills

Each file inside `/skills` exports:

```js
export async function run(input) {
  // skill logic
}
```

Skills are auto-loaded dynamically.

---

## Workflows

Defined in `/workflows/daily-summary.json`:

```json
{
  "steps": [
    {
      "skill": "gmail.fetch",
      "input": { "maxResults": 10 },
      "output": "emails"
    },
    {
      "skill": "groq.summarize",
      "input": {},
      "output": "summary"
    },
    {
      "skill": "gmail.send",
      "input": {},
      "output": "status"
    }
  ]
}
```

The engine:

- Loads workflow
- Executes steps sequentially
- Passes outputs as context to next step
- Retries failed steps
- Logs execution

---

# 📅 Automatic Daily Execution

`index.js` includes cron:

```js
cron.schedule("0 8 * * *", () => {
  runWorkflow("daily-summary");
});
```

Runs daily at 8 AM.

---

# 🔒 Security (.gitignore)

Your `.gitignore` must include:

```
.env
gmail_credentials.json
token.json
logs/
node_modules/
```

Never commit:

- API keys
- OAuth credentials
- token.json
- Logs

---

# 📦 package.json Scripts

```json
"scripts": {
  "start": "node index.js daily-summary",
  "run": "node index.js",
  "generate-token": "node generate-token.js"
}
```

---

# 🧪 Test Groq API Manually

```bash
curl -X POST "https://api.groq.com/openai/v1/chat/completions" \
  -H "Authorization: Bearer $GROQ_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "Explain the importance of fast language models"}
    ],
    "model": "llama-3.3-70b-versatile"
  }'
```

---

# 🏗 What I Built

I created:

- A mini workflow engine
- Plugin architecture
- Gmail integration
- Groq LLM integration
- OAuth handling
- Retry system
- Logging system
- Cron scheduler
- Secure Git-ready project

This is real automation architecture.

---

# 🚀 Possible Upgrades

- YAML workflow support
- Conditional branching
- Parallel execution
- HTML email formatting
- Slack/Telegram notifications
- Web dashboard
- Docker deployment
- Publish as npm package

---

# 📜 License

MIT

---

# 🦞 Mini-Claw Philosophy

"If it's repetitive, automate it.  
If it fails, retry.  
If it breaks, log it."