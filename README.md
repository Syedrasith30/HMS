# Antigravity Hospital Management System (HMS)

A complete futuristic Hospital Management System built with MERN stack + Tailwind CSS + Vite.

## Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express.js, MongoDB
- **Auth**: JWT Authentication

## Project Structure
- `frontend/`: React Application
- `backend/`: Node.js Express API

## Setup Instructions

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (see `.env.example`).
4. Start the server:
   ```bash
   npm run dev
   # or
   npm start
   ```
   Server runs on `http://localhost:5000`.

### 2. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   App runs on `http://localhost:5173`.

## Credentials (For Testing)
- **Admin**: Create via API or check seed data.
- **Doctor/Patient**: Register via `/register`.

## Features
- **Admin Module**: Manage doctors, patients, appointments.
- **Doctor Module**: View appointments, patients.
- **Patient Module**: Book appointments, view history.
- **Futuristic UI**: Glassmorphism, Animations.
