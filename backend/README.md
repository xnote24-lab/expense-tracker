# Backend (Express + MongoDB)

1. Copy `.env.example` to `.env` and set `MONGO_URI`.
2. Install dependencies:

   npm install

3. Start in development:

   npm run dev

API endpoints:
- GET /api/transactions?type=&category=&startDate=&endDate=
- POST /api/transactions
- GET /api/transactions/:id
- PUT /api/transactions/:id
- DELETE /api/transactions/:id

Payload example for POST:

{
  "type": "expense",
  "amount": 42.5,
  "description": "Lunch",
  "category": "food",
  "date": "2025-10-01T12:00:00.000Z"
}
