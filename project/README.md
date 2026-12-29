# Expense Tracker (MERN)

Add, edit, delete and filter expenses, with totals by category.

Stack: MongoDB, Express, React (Vite), Node.js.

## Run locally
1. Start MongoDB, or put an Atlas URI in `server/.env` (copy `server/.env.example`).
2. `npm run build`
3. `npm start`, then open http://localhost:5000

For development, run `npm start` in one terminal and `npm run dev --prefix client` in another.

## API
| Method | Route | Action |
|---|---|---|
| GET | /api/expenses | List |
| POST | /api/expenses | Add |
| PUT | /api/expenses/:id | Update |
| DELETE | /api/expenses/:id | Delete |

## Deploy on Render
- Root Directory: `project`
- Build Command: `npm run build`
- Start Command: `npm start`
- Environment variable: `MONGODB_URI`

## Live Demo
https://expense-tracker-3eg1.onrender.com
