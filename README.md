# Smart Expense Tracker

A premium full-stack expense management experience built with React, Tailwind CSS, Framer Motion, Recharts, Express, MongoDB, and JWT-based authentication.

## Overview

This monorepo contains a modern fintech-style dashboard for tracking transactions, budgets, goals, and smart insights. It includes:

- **React + Vite frontend** with polished UI, route animations, and reusable dashboard components
- **Express backend** with secure authentication, sample account seeding, and CRUD APIs
- **JWT auth + persistent sessions** for login, registration, and protected routes
- **Demo account flow** for instant access and sample data upload
- **Live expense, budget, and analytics data** powered by MongoDB

## Repository Structure

- `client/` — frontend React application
- `server/` — backend Express API and database models
- `.venv/` — optional Python virtual environment (not required for Node apps)

## Key Features

- Secure user registration and login
- Demo user login with seeded sample transactions, budgets, and goals
- Expenses grouped by day and filtered by type
- Budget health meter and category breakdown chart
- Intelligent insights and cashflow analytics
- Responsive dashboard with sidebar navigation

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Framer Motion, Recharts, Lucide React
- Backend: Express, Mongoose, MongoDB, bcrypt, jsonwebtoken
- Dev tooling: Concurrently, Vite proxy, local environment support

## Getting Started

### Requirements

- Node.js `>= 18`
- npm
- MongoDB connection (local or Atlas)

### Install dependencies

```bash
npm install
npm install --prefix server
npm install --prefix client
```

### Environment

Create a `.env` file in `server/` with the following values if you are using a custom MongoDB URI:

```env
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

If no `.env` is provided, the app will fallback to local defaults where possible.

### Run the application

```bash
npm run dev
```

This starts both the backend server and the frontend client concurrently.

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5174` (or next available port)

## Usage

### Public routes

- `/` — marketing landing page
- `/register` — create a new user account
- `/login` — login with email/password

### Protected routes

- `/dashboard` — overview, charts, and insights
- `/transactions` — transaction list with filters
- `/budgets` — monthly budget details
- `/analytics` — analytics insights and trends
- `/settings` — account settings and preferences

### Demo account

Click **Try demo account** on the landing page to sign in automatically with a seeded demo user and preview the app without registration.

### Sample data upload

The dashboard includes a **Load sample data** button that seeds the authenticated user with sample expenses, budgets, and savings goals.

## API Endpoints

### Auth

- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — authenticate user
- `POST /api/auth/demo` — login as demo user and seed demo data
- `POST /api/auth/seed-sample` — seed sample data for current authenticated user
- `GET /api/auth/me` — fetch current user profile

### Expenses

- `GET /api/expenses` — fetch user expenses
- `GET /api/expenses/insights` — fetch analytics insights

### Budgets

- `GET /api/budgets?month=YYYY-MM` — fetch monthly budgets

## Development Notes

- The client uses Vite proxy configuration to forward `/api` requests to the backend during development.
- The backend serves static production builds from `client/dist` when deployed.
- Demo account flow and sample seed logic are implemented in `server/controllers/authController.js`.

## Contributing

Contributions are welcome. Open an issue or create a PR with improvements for:

- UI refinements
- feature extensions (recurring expenses, exports, notifications)
- backend validation and reporting

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
