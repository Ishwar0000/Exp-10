# Student Management System (MERN CRUD)

A production-ready full-stack CRUD application with a modern dashboard UI.

## Tech Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express.js
- Database: MongoDB Atlas + Mongoose
- Notifications: react-hot-toast
- Icons: lucide-react

## Project Structure

```bash
exp/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── studentController.js
│   │   ├── middleware/
│   │   │   └── errorMiddleware.js
│   │   ├── models/
│   │   │   └── Student.js
│   │   ├── routes/
│   │   │   └── studentRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentTable.jsx
│   │   ├── pages/
│   │   │   ├── AddStudentPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── EditStudentPage.jsx
│   │   ├── services/
│   │   │   └── studentApi.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── docs/
│   └── database-operation.png
├── postman_collection.json
├── .gitignore
└── README.md
```

## Features

- Full CRUD for students
- MVC architecture in backend
- Form validation + centralized error handling
- Search/filter students in dashboard
- Delete confirmation popup
- Toast notifications for success/error
- Loading states on data fetch and form submit
- Responsive, modern card-based SaaS style UI

## Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Update `.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Backend runs at: `http://localhost:5000`

## Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Update `.env` if needed:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Frontend runs at: `http://localhost:5173`

## API Endpoints

- `POST /api/students` -> Create student
- `GET /api/students` -> Get all students
- `GET /api/students/:id` -> Get single student
- `PUT /api/students/:id` -> Update student
- `DELETE /api/students/:id` -> Delete student

### Example Request Body

```json
{
  "name": "John Carter",
  "email": "john.carter@example.com",
  "course": "Computer Science"
}
```

## Deployment Guide

### 1. MongoDB Atlas

1. Create a free cluster in MongoDB Atlas.
2. Create a database user.
3. Allow network access from your backend host (or `0.0.0.0/0` for quick setup).
4. Copy the connection string and put it in backend `MONGODB_URI`.

### 2. Backend on Render (or Railway)

1. Push code to GitHub.
2. Create a new Web Service on Render.
3. Root directory: `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `PORT=5000`
   - `MONGODB_URI=...`
   - `FRONTEND_URL=https://your-frontend-domain.vercel.app`
   - `NODE_ENV=production`
7. Deploy and copy backend URL, for example: `https://your-backend.onrender.com`

### 3. Frontend on Vercel

1. Import project from GitHub.
2. Root directory: `frontend`
3. Framework preset: `Vite`
4. Add environment variable:
   - `VITE_API_BASE_URL=https://your-backend.onrender.com/api`
5. Deploy.

### 4. Final CORS Check

Ensure backend `FRONTEND_URL` contains your exact deployed Vercel domain.

## Postman Testing

Import `postman_collection.json` in Postman.

Set collection variables:

- `baseUrl`: `http://localhost:5000/api` (local) or deployed backend URL + `/api`
- `studentId`: any valid MongoDB document id from created student

## Database Operation Screenshot

The screenshot below shows the database operation output for this project:

![Database Operation Screenshot](docs/database-operation.png)

## Production Notes

- Keep a single MongoDB connection per server process.
- Use strong Atlas DB credentials.
- Restrict CORS to known frontend domains.
- Add rate limiting and request validation middleware as next hardening steps.
