# Student Management App

A full-stack web app for managing students. You can add, list, edit and delete students.

**Live website:** https://student-api.sab-224007.workers.dev

## Tech stack

| Part | Technology |
|------|------------|
| Frontend | React (Vite) |
| Backend API | Cloudflare Workers |
| Database | Cloudflare D1 (SQLite) |
| ORM | Drizzle ORM |

## Features

- Add a student (name, email, course)
- List all students
- Edit a student
- Delete a student

## Project structure

```
.
├── frontend/                  React app
│   ├── src/App.jsx            Form, student list, Edit and Delete buttons
│   └── vite.config.js         Sends /api requests to the Worker during development
└── my-web-app/backend/        Cloudflare Worker API
    ├── src/index.js           API endpoints (GET, POST, PUT, DELETE)
    ├── src/schema.js          Drizzle schema for the students table
    ├── schema.sql             SQL to create the students table
    ├── migration-add-course.sql   Adds the course column to an existing table
    └── wrangler.jsonc         Worker, D1 and static-site configuration
```

## Database table

`students`

| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER | Primary key, auto increment |
| name | TEXT | Required |
| email | TEXT | Required |
| course | TEXT | Required |

## API endpoints

| Method | URL | What it does |
|--------|-----|--------------|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Add a student. Body: `{ "name", "email", "course" }` |
| PUT | `/api/students?id=1` | Update student 1. Body: `{ "name", "email", "course" }` |
| DELETE | `/api/students?id=1` | Delete student 1 |

## Run locally

You need Node.js installed.

**1. Backend** (in its own terminal, and keep it running)

```
cd my-web-app/backend
npm install
npx wrangler d1 execute student-db --local --file=./schema.sql
npx wrangler dev
```

The API runs at http://localhost:8787.

**2. Frontend** (in a second terminal)

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Deploy

```
cd frontend
npm run build
cd ../my-web-app/backend
npx wrangler d1 execute student-db --remote --file=./schema.sql
npx wrangler deploy
```

The Worker serves the built React app and handles every request under `/api/`.

## How adding a student works

1. The user fills in the form and clicks **Add Student**.
2. React sends the data as JSON in a POST request to `/api/students`.
3. The Worker reads the data and checks that name, email and course are filled in.
4. Drizzle ORM turns the data into an SQL `INSERT` command.
5. D1 runs the command and saves the student as a new row.
6. The Worker replies "Student added", and React reloads the list so the new student appears.
