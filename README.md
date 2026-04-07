
## Project Title

**MeetMind — AI-Powered Meeting Intelligence Hub**

---

## The Problem

Organizations hold dozens of meetings every week, each producing transcripts that can run 20+ pages long. Critical information — decisions made, tasks assigned, reasoning behind strategies — gets buried in pages of dialogue and effectively gets lost. This forces team members into a painful "Double Work" cycle of re-discussing things that were already decided, instead of executing on them.

---

## The Solution

MeetMind is an AI-powered web application that transforms raw meeting transcripts into structured intelligence. Users upload a transcript file and MeetMind automatically extracts action items, decisions, sentiment analysis, and provides an AI chatbot — all powered by Google Gemini AI. The goal is simple: teams should stop re-reading and start delivering.

### Key Features:

| Feature | Description |
|---|---|
| 📝 Auto Meeting Summary | Generates TL;DR, key points, outcome and next steps |
| 🎯 Action Item Extractor | Extracts who needs to do what and by when |
| ✅ Action Item Status Tracker | Mark tasks as Done, In Progress or Pending |
| ✅ Decision Tracker | Captures every decision with full context |
| ❓ Gap Detector | Flags questions raised but never answered |
| 📈 Sentiment Analysis | Heatmap and per-speaker sentiment breakdown |
| 🗣️ Participation Fairness | Pie chart showing talk-time per speaker |
| 💬 AI Chatbot | Ask anything about your meeting with cited answers |
| 💬 Cross-meeting Chatbot | Ask questions across ALL meetings at once |
| 🔍 Meeting Search | Search across all uploaded meetings instantly |
| ⬇️ Export CSV & PDF | Download full analysis as CSV or PDF |

---

## Tech Stack

### Programming Languages
- JavaScript (ES6+)
- JSX
- HTML5
- CSS3

### Frameworks & Libraries
- **React.js** — Frontend framework
- **Tailwind CSS** — Styling and UI design
- **React Router DOM** — Page navigation and routing
- **Recharts** — Data visualization (bar charts, pie charts)
- **jsPDF** — PDF generation
- **jsPDF-AutoTable** — Table formatting in PDF exports

### APIs & Third-party Tools
- **Google Gemini 2.5 Flash API** — AI analysis, chatbot, sentiment, summaries
- **Google AI Studio** — API key management

### Storage
- **Browser localStorage** — Client-side data persistence

### Dev Tools
- **Node.js** — Runtime environment
- **npm** — Package manager
- **Git & GitHub** — Version control
- **Vercel** — Deployment and hosting
- **VS Code** — Code editor

---

## Setup Instructions

### Prerequisites

Make sure you have the following installed on your machine:
- Node.js (v16 or higher)
- npm (comes with Node.js)
- A free Google Gemini API key

### Step 1 — Clone the Repository
```bash
git clone [https://github.com/Aayshar/MeetMind--meeting-intelligence-hub.git](https://github.com/Aayshar/MeetMind--meeting-intelligence-hub.git)
cd meet-mind-meeting-intelligence-hub
```

### Step 2 — Install Dependencies
```bash
npm install
```

### Step 3 — Configure Environment Variables

Create a `.env` file in the root directory of the project:
```bash
touch .env
```

Add your Gemini API key to the `.env` file:
```
REACT_APP_GEMINI_API_KEY=your_gemini_api_key_here
```

**How to get a free Gemini API key:**
1. Visit [https://aistudio.google.com](https://aistudio.google.com)
2. Sign in with your Google account
3. Click **"Get API Key"** in the left sidebar
4. Click **"Create API Key"**
5. Copy the key and paste it into your `.env` file

### Step 4 — Run the Application
```bash
npm start
```

The application will open automatically at:
```
http://localhost:3000
```

### Step 5 — Build for Production (Optional)
```bash
npm run build
```

---

## Project Structure
```
meet-mind-meeting-intelligence-hub/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Navbar.js
│   ├── pages/
│   │   ├── LandingPage.js
│   │   ├── Dashboard.js
│   │   ├── UploadPage.js
│   │   └── MeetingDetail.js
│   ├── utils/
│   │   └── gemini.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── .env
├── package.json
├── tailwind.config.js
└── README.md
```

---

## Supported File Formats

| Format | Type | Description |
|---|---|---|
| `.txt` | Transcript | Plain text meeting transcript |
| `.vtt` | Transcript | WebVTT subtitle/transcript file |
| `.mp3` | Audio | Audio recording (coming soon) |
| `.mp4` | Video | Video recording (coming soon) |

---

## Usage Guide

1. Visit the **Landing Page** at `localhost:3000`
2. Click **"Get Started"** to go to the Dashboard
3. Click **"Upload New Meeting"** or **"+ New Meeting"**
4. **Drag and drop** a `.txt` or `.vtt` transcript file
5. Add a **Project Name** and **Meeting Date** (optional)
6. Click **"Upload for AI Analysis"**
7. On the Meeting Detail page, click **"Analyze with AI"**
8. Explore all tabs:
   - **Summary** — Get TL;DR and key points
   - **Action Items** — See tasks with status tracker
   - **Decisions** — View all decisions made
   - **Gaps** — See unanswered questions
   - **Sentiment** — View mood analysis and heatmap
   - **Participation** — See talk-time breakdown
   - **Chatbot** — Ask questions about the meeting
9. **Export** your analysis as CSV or PDF
10. Use the **Cross-meeting Chatbot** on the Dashboard to ask questions across all meetings

---

## Live Demo

🌐 [meet-mind-meeting-intelligence-hub.vercel.app](https://meet-mind-meeting-intelligence-hub.vercel.app)

---
## GitHub Repository

📁 [github.com/Aayshar/MeetMind--meeting-intelligence-hub](https://github.com/Aayshar/MeetMind--meeting-intelligence-hub
)

---


## Built For

**Cymonic.ai Hackathon 2026**


---
