# Maid & Nanny Service Management Platform

A full-stack web app for browsing, registering, and booking maids/nannies. Built with HTML, CSS, vanilla JavaScript, Node.js, Express, and MongoDB.

## Features
- Browse available maids/nannies (filter by type)
- Register a new worker
- Book a worker (creates a booking)
- Admin view to see all bookings and update status

## Tech Stack
- Frontend: HTML, CSS, JavaScript (fetch API)
- Backend: Node.js, Express
- Database: MongoDB (Mongoose)

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a `.env` file (copy from `.env.example`):
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/maid_nanny_platform
   ```
   Or use a MongoDB Atlas connection string.

3. Run the server:
   ```
   npm run dev
   ```
   (or `npm start` for production)

4. Open `http://localhost:5000` in your browser.

## Folder Structure
```
maid-nanny-platform/
├── config/db.js          # MongoDB connection
├── controllers/          # Route logic
├── models/                # Mongoose schemas (Worker, Booking)
├── routes/                # API routes
├── public/                 # Frontend (HTML, CSS, JS)
├── server.js             # Entry point
└── package.json
```

## API Endpoints

### Workers
- `GET /api/workers` — list workers (query: `type`, `available`)
- `GET /api/workers/:id` — get one worker
- `POST /api/workers` — register worker
- `PUT /api/workers/:id` — update worker
- `DELETE /api/workers/:id` — delete worker

### Bookings
- `GET /api/bookings` — list bookings
- `POST /api/bookings` — create booking
- `PUT /api/bookings/:id/status` — update booking status
- `DELETE /api/bookings/:id` — delete booking

## Next Steps / Ideas
- Add authentication (JWT) for admin panel
- Add worker profile photos (multer upload)
- Add reviews/ratings for workers
- Deploy: backend on Render/Railway, MongoDB Atlas for DB
