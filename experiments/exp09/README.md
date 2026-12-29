# Student REST API (Express + MongoDB)

## Run
1. Start MongoDB.
2. `npm install`
3. `npm start` (runs at http://localhost:5000)

For MongoDB Atlas, set the `MONGODB_URI` environment variable.

## Routes
| Method | Route | Action |
|---|---|---|
| POST | /students | Add a student |
| GET | /students | List all students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |