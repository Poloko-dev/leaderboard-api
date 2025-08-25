Ah, I understand now! You want a **ready-to-save Markdown file** written directly as plain text without any extra code blocks. Here’s the full `README.md` content you can just copy-paste into a file:

---

# Multi-Game Leaderboard API

A simple **multi-game leaderboard API** built with **TypeScript** and **Express**, supporting:

- Score submissions per player per game
- Top 10 leaderboard per game
- Basic score validation
- Rate limiting to prevent spam
- In-memory storage (event-sourcing style)

---

## Table of Contents

- Installation
- Running the API
- API Endpoints
- Score Validation
- Rate Limiting
- Testing with Postman
- Future Enhancements
- Author

---

## Installation

1. Clone the repository:

git clone <repository-url>
cd leaderboard-api

2. Install dependencies:

npm install

3. Install dev dependencies (TypeScript & types):

npm install --save-dev typescript ts-node @types/node @types/express @types/express-rate-limit

---

## Running the API

Start the API with:

npx ts-node src/index.ts

The API will run at:

[http://localhost:5000/api](http://localhost:5000/api)

Test the root endpoint:

[http://localhost:5000/](http://localhost:5000/)

---

## API Endpoints

### 1. Submit a score

- Method: POST
- URL: `/api/scores`
- Headers: `Content-Type: application/json`
- Body:

{
"playerId": "alice",
"gameId": "chess",
"score": 1200
}

- Response:

{
"ok": true,
"event": {
"eventId": "evt-abc123",
"playerId": "alice",
"gameId": "chess",
"score": 1200,
"timestamp": 1690000000000
}
}

---

### 2. Get Top 10 leaderboard for a game

- Method: GET

- URL: `/api/leaderboard/:gameId/top10`

- Example: `/api/leaderboard/chess/top10`

- Response:

{
"ok": true,
"top": \[
{
"playerId": "alice",
"score": 1200,
"timestamp": 1690000000000
}
]
}

---

### 3. View all events (debug)

- Method: GET

- URL: `/api/events`

- Response: Returns all submitted scores (ScoreEvents).

---

## Score Validation

- Only numeric scores allowed.
- Minimum score: 0
- Maximum score: 10,000
- Submitting a score outside this range returns:

{ "error": "Score must be between 0 and 10000" }

---

## Rate Limiting

- Maximum 1 score submission per IP per minute.
- If exceeded, returns:

{ "error": "Too many requests, please try again later." }

---

## Testing with Postman

1. Submit a score

   - POST `/api/scores`
   - JSON body as shown above.

2. Get leaderboard

   - GET `/api/leaderboard/chess/top10`

3. View events

   - GET `/api/events`

- Make sure Content-Type is `application/json` for POST requests.

---

## Future Enhancements

- Persist events to a database (MongoDB/PostgreSQL)
- Add user authentication & JWT
- More advanced anti-tamper validation (HMAC or behavioral checks)
- Pagination for leaderboards beyond top 10

---

## Author

Poloko Nkolanyane

---

This is a **complete Markdown file**. You can save it as `README.md` directly, and all headings, lists, and formatting will render correctly in GitHub or VS Code.

If you want, I can also make a **fully formatted Postman collection** JSON for all endpoints so you can import it and test immediately. Do you want me to do that?
