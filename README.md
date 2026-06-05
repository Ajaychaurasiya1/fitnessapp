# fitnessapp (WorkBuddy)

A full-stack workout tracking application that helps you log exercises, monitor progress, and stay consistent with your fitness goals.

## Features

- **Authentication** — Secure signup and login with JWT
- **Workout Logging** — Create, edit, and delete workout records
- **Exercise Categories** — Organize workouts by push, pull, legs, cardio, and more
- **Dashboard** — View total volume, 14-day volume chart, session count, and category breakdown
- **Exercise Templates** — Quick-add common exercises with one click
- **Profile** — Account overview and quick stats

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 19, React Router, Axios       |
| Backend  | Node.js, Express 5, MongoDB/Mongoose|
| Auth     | JWT, bcrypt                         |

## Project Structure

```
workbuddy/
├── client/                 # React frontend
│   └── src/
│       ├── components/     # Reusable UI (common, layout, workout)
│       ├── config/         # API configuration
│       ├── constants/      # Shared constants
│       ├── context/        # React context providers
│       ├── hooks/          # Custom React hooks
│       ├── pages/          # Route-level pages
│       ├── services/       # API service layer
│       └── utils/          # Helper functions
├── server/                 # Express backend
│   ├── config/             # Database & app config
│   ├── controllers/        # Route handlers
│   ├── middleware/         # Auth & request middleware
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API route definitions
│   └── utils/              # Token & helpers
└── package.json            # Root workspace scripts
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB running locally on `mongodb://localhost:27017`

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment

Copy the example env file and set your JWT secret:

```bash
cp server/.env.example server/.env
```

### 3. Start development servers

```bash
npm run dev
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend (local): [http://localhost:4000](http://localhost:4000)
- Backend (production): [https://fitness-j41c.onrender.com](https://fitness-j41c.onrender.com)

## API Endpoints

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| POST   | `/api/user/signup`    | Register a new user      |
| POST   | `/api/user/login`     | Login and receive JWT    |
| GET    | `/api/workouts`       | List user's workouts     |
| POST   | `/api/workouts`       | Create a workout         |
| PATCH  | `/api/workouts/:id`   | Update a workout         |
| DELETE | `/api/workouts/:id`   | Delete a workout         |
| GET    | `/api/stats`          | User workout statistics  |

## Scripts

| Command              | Description                    |
|----------------------|--------------------------------|
| `npm run dev`        | Start both client and server   |
| `npm run dev:client` | Start React dev server only    |
| `npm run dev:server` | Start Express server only      |
| `npm run build`      | Build client for production    |
