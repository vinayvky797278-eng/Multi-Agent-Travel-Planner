# Multi-Agent Travel Planner

An AI-powered travel planning application that uses a multi-agent architecture to generate comprehensive trip plans. Built with React on the frontend and Node.js/Express on the backend, powered by Google Gemini AI.

## Architecture

The backend uses a **multi-agent system** where each agent handles a specific aspect of travel planning:

| Agent | Responsibility |
|---|---|
| `travelManager` | Orchestrates all agents and assembles the final plan |
| `itineraryAgent` | Builds day-by-day itineraries |
| `placesAgent` | Recommends attractions and points of interest |
| `weatherAgent` | Fetches weather forecasts for the destination |
| `routeAgent` | Plans optimal travel routes |
| `geocodingAgent` | Resolves location names to coordinates |
| `budgetAgent` | Estimates costs and budget breakdown |

## Project Structure

```
ai-travel-agent/
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── server/          # Node.js/Express backend
    ├── agents/      # Multi-agent system
    ├── routes/      # API routes
    ├── services/    # Gemini AI integration
    └── index.js
```

## Getting Started

### Prerequisites

- Node.js 18+
- A [Google Gemini API key](https://aistudio.google.com/app/apikey)

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the server:

```bash
node index.js
```

The API will be available at `http://localhost:5000`.

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## API

### `POST /api/travel/plan`

Generate a complete trip plan based on a natural language request.

**Request body:**
```json
{
  "request": "Plan a 5-day trip to Tokyo for 2 people on a moderate budget"
}
```

**Response:**
```json
{
  "success": true,
  "tripPlan": { ... }
}
```

## Tech Stack

**Frontend**
- React 19
- Vite 8
- Oxlint

**Backend**
- Node.js / Express 5
- Google Gemini AI (`@google/genai`)
- dotenv, cors
