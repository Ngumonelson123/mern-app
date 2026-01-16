# MERN Task Manager

A full-stack task management application built with MongoDB, Express, React, and Node.js.

## Features

- Create, read, update, and delete tasks
- RESTful API backend
- React frontend with Vite
- MongoDB Atlas database

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

## Installation

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Frontend Setup

```bash
cd frontend
npm install
```

## Running the Application

### Development Mode

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/:id` - Get a single task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/health` - Health check

## Project Structure

```
mern-app/
├── backend/
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── server.js        # Express server
│   └── .env             # Environment variables
└── frontend/
    ├── src/             # React components
    ├── public/          # Static assets
    └── vite.config.js   # Vite configuration
```

## Technologies Used

**Backend:**
- Express.js
- MongoDB & Mongoose
- dotenv
- CORS

**Frontend:**
- React
- Vite
- Axios (for API calls)

## License

ISC
# mern-app
