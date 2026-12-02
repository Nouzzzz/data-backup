# E-commerce app (MERN)

## Features
- User registration and login with hashed passwords and JWT authentication.
- Authenticated product creation with Cloudinary image uploads.
- Public product catalogue backed by MongoDB.
- React, Redux Toolkit, React Router, Axios and Vite frontend.

## Requirements
- Node.js 20.19+ (or 22.12+) for the included Vite version.
- MongoDB local instance or MongoDB Atlas database.
- Cloudinary account for product image uploads.

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, then set `MONGO_URI`, a long random `JWT_SECRET`, and your Cloudinary credentials. `CLIENT_URL` should contain the frontend origin (default `http://localhost:5173`).

Start the API:
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 2. Frontend
In a second terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env` if you need a different API URL, then run:
```bash
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## API routes
| Method | Route | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/profile` | Bearer token | Current user |
| GET | `/api/products` | No | List products |
| POST | `/api/products/create` | Bearer token + image | Create product |

Product uploads use the multipart field name `image`. Images are limited to 5 MB.

## Notes
- Do not commit `.env` files or expose Cloudinary/JWT secrets.
- The previous frontend used several different API paths and the backend imported controller/middleware directories that did not exist. This version standardizes all API routes under `/api`, fixes those imports, and registers the product reducer in Redux.
