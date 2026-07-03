# Campus Notifications System

## Description

This project fetches campus notifications from the given API and displays them in a simple React frontend.

## Tech Stack

- Node
- Express
- React
- Axios

## Features


- Fetch notifications from backend
- Filter notifications by type
- Sort notifications by latest or oldest timestamp
- Show notifications in simple cards

## Backend Setup

```bash
cd backend
npm install
node server.js
```

Backend runs on:

```text
http://127.0.0.1:5000
```


## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://127.0.0.1:5173
```

## API Endpoint Used

Backend route:

```text
GET /api/notifications
```

External API:

```text
GET http://20.207.122.201/evaluation-service/notifications
```

## Logging

The backend uses the required logging middleware from `logging_middleware/logger.js`.
