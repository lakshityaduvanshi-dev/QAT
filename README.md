# JWT Authentication (MERN)

Role-based JWT authentication with a React frontend and an Express + MongoDB backend.

## Structure
- `backend/`  Express API (register, login, protected and admin-only routes)
- `frontend/` React (Vite) app with AuthContext, Axios interceptors and ProtectedRoute

## Run locally
Backend:
```
cd backend
cp .env.example .env     # fill in MONGO_URI and JWT_SECRET
npm install
npm start
```
Frontend:
```
cd frontend
cp .env.example .env     # set VITE_API_URL (default http://localhost:5000/api)
npm install
npm run dev
```

## API
| Method | Route | Access |
|---|---|---|
| POST | /api/auth/register | public |
| POST | /api/auth/login | public |
| GET | /api/auth/me | logged-in |
| GET | /api/auth/admin | admin only |

## Deployment
- Frontend: Vercel (set `VITE_API_URL` to the backend URL + `/api`)
- Backend: Render (set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`)
- Database: MongoDB Atlas free tier

Live frontend: https://frontend-jwt-assignment.vercel.app/
