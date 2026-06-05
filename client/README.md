# WorkBuddy Client

React frontend for the WorkBuddy workout tracking application.

## Structure

```
src/
├── components/
│   ├── common/       # Reusable UI (Button, Card, EmptyState, LoadingSpinner)
│   └── layout/       # Layout components (Footer)
├── config/           # API endpoint configuration
├── constants/        # Exercise categories and shared constants
├── context/          # Auth and Workout context providers
├── hooks/            # Custom hooks (useLogin, useSignup, useLogout)
├── pages/            # Route pages (Home, Dashboard, Profile, Login, Signup)
├── services/         # API service layer
└── utils/            # Formatting helpers
```

## Scripts

```bash
npm start    # Start dev server on port 3000
npm build    # Production build
npm test     # Run tests
```

## Environment

Optionally set `REACT_APP_API_URL` to override the default API base (`http://localhost:4000`).
