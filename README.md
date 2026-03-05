# Zenith — Mental Health Micro Support Platform

A web platform that provides quick, accessible, and anonymous emotional support for students through mood tracking, stress-relief tools, a supportive chatbot, and anonymous peer connection.

## Features

🎭 **Mood Tracker** — Log your mood with emojis, add journal entries, visualize trends with charts  
🧘 **Stress Relief Toolkit** — 4-7-8 breathing exercise, 5-4-3-2-1 grounding, meditation timer, journaling  
💬 **Supportive Chatbot** — Empathetic chatbot with crisis detection and stress-relief suggestions  
🤝 **Anonymous Peer Support** — Post feelings anonymously, react with supportive emojis  
📚 **Resources** — Emergency helplines, self-care tips, and warning signs awareness  

## Tech Stack

- **Frontend:** Vite + React
- **Backend:** Express.js
- **Database:** PostgreSQL
- **Charts:** Chart.js
- **Icons:** Lucide React

## Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL

### Setup

1. Clone the repository:
```bash
git clone https://github.com/dhanush-10-1/zenith.git
cd zenith
```

2. Install dependencies:
```bash
cd client && npm install
cd ../server && npm install
```

3. Create a PostgreSQL database:
```sql
CREATE DATABASE zenith;
```

4. Configure database (optional, defaults to localhost:5432 with user `postgres`):
```bash
export PG_HOST=localhost
export PG_PORT=5432
export PG_DATABASE=zenith
export PG_USER=postgres
export PG_PASSWORD=postgres
```

5. Start the servers:
```bash
cd server && node server.js
cd client && npm run dev
```

6. Open http://localhost:5173

## Project Structure

```
zenith/
├── client/                  # Vite React frontend
│   ├── src/
│   │   ├── components/      # Sidebar
│   │   ├── pages/           # Welcome, Dashboard, MoodTracker,
│   │   │                    # StressRelief, Chatbot, PeerSupport, Resources
│   │   ├── utils/           # Chatbot engine
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/                  # Express API
│   ├── db/init.js           # PostgreSQL table setup
│   ├── routes/
│   │   ├── moods.js         # Mood CRUD endpoints
│   │   └── posts.js         # Peer support posts & reactions
│   ├── server.js
│   └── package.json
└── README.md
```