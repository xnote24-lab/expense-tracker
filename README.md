# Expense Tracker (Monorepo)

This repository contains a simple Expense Tracker app with:

- backend: Node.js + Express + MongoDB (Mongoose)
- frontend: React (Vite) + Tailwind CSS + Redux Toolkit + Chart.js

See each package's README for setup and run instructions.

Root quick start:

1. Install dependencies for backend and frontend:

   # in workspace root
   cd backend
   npm install

   cd ../frontend
   npm install

2. Create `.env` in `backend` based on `.env.example` and set MONGO_URI.
3. Start backend: `npm run dev` (uses nodemon)
4. Start frontend: `npm run dev`

That's it — API endpoints are exposed at `/api/transactions` and the frontend talks to it.
