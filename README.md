# Quick Start Guide

Follow these instructions to get the Release Checklist Tool running locally.

## 1. Prerequisites

- **Node.js** (v18+)
- **PostgreSQL** database (Local or Cloud like Neon/Supabase)

## 2. Environment Setup

At the root of the project, copy the environment template:
```bash
cp .env.example .env
```
Open `.env` and fill in your actual PostgreSQL database URL:
```env
DATABASE_URL=postgresql://user:password@host:5432/dbname
```

## 3. Setup Backend & Database

Open a terminal and run:
```bash
cd server
npm install

# Initialize the database table AND add sample data automatically
npm run seed

# Start the development server
npm run dev
```
*(Backend now runs on http://localhost:4000)*

## 4. Setup Frontend

Open a new terminal window and run:
```bash
cd client
npm install

# Start the Vite development server
npm run dev
```
*(Frontend now runs on http://localhost:5173)*

## 5. Usage

1. Open your browser and go to `http://localhost:5173`.
2. You will see the sample releases pre-populated by the `npm run seed` command.
3. You can click on "New release" to add more, or "View" to check off steps. All changes save to your Postgres database.
