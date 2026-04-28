# Food Waste Redistribution System

A hackathon-ready full-stack MVP that reduces food waste by connecting donors with receivers in real time. The project ships with a vibrant React frontend, an Express backend, Socket.IO notifications, an interactive map, role-based dashboards, and MongoDB-ready schemas with an in-memory fallback for quick demos.

## Tech Stack

- Frontend: React + Vite + Tailwind CSS + Framer Motion + Recharts + React Leaflet
- Backend: Node.js + Express + Socket.IO
- Database: MongoDB-ready Mongoose models with `USE_IN_MEMORY_DB=true` demo mode by default
- Auth: JWT-based signup/login

## Demo Accounts

These accounts are auto-seeded when the backend runs in default in-memory mode:

- Donor: `donor@foodloop.app` / `foodhero123`
- Receiver: `receiver@foodloop.app` / `foodhero123`
- Admin: `admin@foodloop.app` / `foodhero123`

## Folder Structure

```text
food-waste-redistribution-system/
├── backend/
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/
│       ├── constants/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── repositories/
│       ├── routes/
│       ├── services/
│       └── utils/
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── components/
│       ├── context/
│       ├── data/
│       ├── layouts/
│       ├── lib/
│       ├── pages/
│       └── routes/
├── package.json
└── README.md
```

## Core Features

- Role-based user flows for donors, receivers, and admins
- JWT signup/login with protected dashboard access
- Donor listing creation, management, and pickup completion
- Receiver nearby food discovery with map and quantity/distance filters
- Request lifecycle with pending, approved, rejected, picked-up, and completed statuses
- Realtime notifications for new listings and status changes
- Dashboard cards and charts for network impact storytelling

## Backend API Endpoints

### Auth

- `POST /api/auth/signup` - Create a new account
- `POST /api/auth/login` - Login and receive JWT
- `GET /api/auth/me` - Fetch current authenticated user

### Listings

- `GET /api/listings` - Get listings, supports `lat`, `lng`, `minQuantity`, `maxDistance`, `status`
- `GET /api/listings/mine` - Get donor-owned listings
- `POST /api/listings` - Create a listing
- `PUT /api/listings/:id` - Edit a listing
- `PATCH /api/listings/:id/status` - Update listing status

### Requests

- `POST /api/requests` - Create a food pickup request
- `GET /api/requests/mine` - Get requests for the current user
- `PATCH /api/requests/:id/status` - Update request status

### Dashboard

- `GET /api/dashboard/summary` - Role-aware dashboard stats, highlights, and chart data

### Notifications

- `GET /api/notifications` - Fetch current user notifications
- `PATCH /api/notifications/:id/read` - Mark a notification as read

### Health

- `GET /api/health` - API health check

## Database Schema

### User

- `name`
- `email`
- `passwordHash`
- `role`
- `organization`
- `phone`
- `location { label, lat, lng }`
- `createdAt`, `updatedAt`

### Listing

- `donorId`
- `donorName`
- `donorOrganization`
- `foodName`
- `quantity`
- `category`
- `location { label, lat, lng }`
- `expiryTime`
- `notes`
- `status`
- `createdAt`, `updatedAt`

### Request

- `listingId`
- `donorId`
- `receiverId`
- `receiverName`
- `receiverOrganization`
- `quantityRequested`
- `status`
- `pickupNote`
- `createdAt`, `updatedAt`

### Notification

- `targetUserId`
- `roleAudience`
- `title`
- `message`
- `type`
- `isRead`
- `metadata`
- `createdAt`, `updatedAt`

## Setup Instructions

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Default backend behavior:

- Uses `USE_IN_MEMORY_DB=true`
- Seeds demo accounts and sample data automatically

To switch to MongoDB:

1. Set `USE_IN_MEMORY_DB=false` in `backend/.env`
2. Add a valid `MONGODB_URI`
3. Restart the backend

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

### 3. Open the App

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

## Notes for Judges / Demo Day

- Use the landing page to frame the problem and product vision
- Log in as a donor to create a new listing live
- Open a second session as a receiver to request that listing
- Show realtime notifications and status progression
- Switch to admin to highlight impact visibility and network monitoring

## Validation Notes

- Backend JavaScript files were syntax-checked with `node --check`
- Dependency installation and a full frontend build were not completed in this environment because network access is restricted
