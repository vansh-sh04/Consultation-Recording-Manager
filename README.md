# Pundit Ji — Consultation Recording Manager

A full-stack CRM-style web application built for spiritual/astrological consultants to manage client consultations, record sessions, transcribe audio, and maintain detailed client profiles.

---

##  What This Project Is About

Pandit Ji is a private consultation management tool designed for practitioners who conduct astrological or spiritual consultations. It replaces scattered notes, voice memos, and memory with a structured digital system that can:

- **Record and transcribe** consultation sessions via microphone (powered by Groq Whisper AI)
- **Manage clients** with detailed profiles, birth charts, and planetary concern notes
- **Track consultations** with status management, timestamped notes, and gemstone/product recommendations
- **Search and filter** across all customers and consultations from a clean, premium dashboard

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 | UI framework (single-file component architecture) |
| Vite | Dev server & build tool |
| Vanilla CSS | Custom design system with CSS variables (dark luxury theme) |
| Web Speech API (`webkitSpeechRecognition`) | Live real-time transcription during recording |
| HTML5 MediaRecorder API | Audio recording from the browser microphone |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express | REST API server |
| SQLite3 | Lightweight embedded database |
| Multer | Audio file upload handling |
| Groq API (Whisper) | Server-side audio transcription |
| JSON Web Tokens (JWT) | Stateless authentication |
| bcryptjs | Password hashing |
| dotenv | Environment variable management |

---

## 🏗 Architecture

```
Consultation Recording Manager/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── App.jsx          # Entire frontend (SPA, single large component)
│       ├── api.js           # Axios-based API client wrapper
│       └── index.css        # Global design system & component styles
│
├── server/                  # Express backend
│   ├── server.js            # All API routes, auth middleware, Groq integration
│   ├── database.js          # SQLite schema setup & seed logic
│   ├── uploads/             # Stored audio recording files
│   └── .env                 # API keys & secrets (not committed)
│
└── package.json             # Root scripts to run both servers concurrently
```

### Data Flow

```
Browser (React)
  │
  ├─ MediaRecorder → records audio blob
  ├─ webkitSpeechRecognition → live interim transcript
  │
  └─ POST /api/consultations
        ├─ Saves consultation record to SQLite
        ├─ Uploads audio file (Multer)
        └─ Sends audio to Groq Whisper → saves transcript to DB
```

### Auth Flow
- JWT-based login. Token stored in `localStorage`.
- All protected API routes validate the `Authorization: Bearer <token>` header.

---

##  Assumptions

- The app is intended for **single-practitioner use** (one consultant, multiple clients).
- Audio recordings are stored **locally on the server filesystem** (`/server/uploads/`) — not on cloud storage.
- Transcription requires an active **Groq API key** in `server/.env`.
- The database (`pundit_ji.db`) is an SQLite file — suitable for moderate data volumes (thousands of records).
- The client and server run on separate ports (`5173` for Vite, `3001` for Express) during development.
- Users are pre-seeded or created via the registration flow; no admin panel exists.

---

##  Getting Started

### Prerequisites
- Node.js v18+
- A [Groq API key](https://console.groq.com)

### Install & Run

```bash
# Install all dependencies (root + client + server)
npm run install:all

# Add your Groq API key
echo "GROQ_API_KEY=your_key_here" >> server/.env

# Run both frontend and backend concurrently
npm run dev
```

Frontend: `http://localhost:5173`
Backend API: `http://localhost:3001`

---

## 🔮 Future Improvements

| Area | Improvement |
|---|---|
| **Storage** | Migrate audio files to cloud storage (AWS S3 / Cloudflare R2) |
| **Database** | Upgrade to PostgreSQL for multi-user / concurrent access |
| **Multi-user** | Role-based access (assistant, consultant, admin) |
| **Transcription** | Speaker diarization — label "Consultant" vs "Client" in transcript |
| **AI Insights** | Auto-summarise consultation and extract product recommendations using LLM |
| **Mobile App** | React Native companion app for recording on the go |
| **Export** | PDF export of consultation reports for clients |
| **Notifications** | Email/SMS reminders via Twilio or Resend |
| **Search** | Full-text search across transcripts using SQLite FTS5 |
| **Offline** | PWA support so the app works without internet on local network |

---

## 👤 Author - Vansh Sharma

The `server/.env` file and `server/uploads/` directory are excluded from version control.