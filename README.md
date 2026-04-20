# JobFlow - Modern MERN Job Portal

JobFlow is a premium, full-stack job portal built with the MERN stack (MongoDB, Express, React, Node.js). It features a visually stunning glassmorphism design, real-time updates, and separate dashboards for Job Seekers, Employers, and Admins.

## Features

*   **Role-Based Access Control:** Separate flows for Seekers, Employers, and Administrators.
*   **Premium UI/UX:** Built with Tailwind CSS v4 and Framer Motion for smooth animations and a premium glassmorphic aesthetic. Fully responsive and supports Dark Mode.
*   **Job Searching & Filtering:** Advanced filtering by category, salary, location, and full-text search with debouncing.
*   **Applicant Tracking System (ATS):** Employers can easily manage applications, assign statuses (Shortlisted, Interview, Rejected), and view resumes.
*   **Real-time Notifications:** Leveraging Socket.io for instant alerts on application status changes and new applications.
*   **File Uploads:** Secure resume uploading using Multer.
*   **Secure Authentication:** JWT-based protection with secure password hashing via bcrypt.

## Tech Stack

*   **Frontend:** React 19, Vite, Tailwind CSS v4, Framer Motion, Redux Toolkit, React Router, Axios.
*   **Backend:** Node.js, Express.js, MongoDB (Mongoose), Socket.io, JWT, Multer.

## Setup Instructions

### 1. Requirements
*   Node.js v18+ 
*   MongoDB Instance (Local or Atlas)

### 2. Backend Setup
1. Open the `backend` folder.
2. Run `npm install` to install dependencies.
3. Create a `.env` file in the `backend` root (refer to `.env.example`). You will need at least:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRE=30d
   CLIENT_URL=http://localhost:5173
   ```
4. Start the backend development server: `npm run dev` (runs on port 5000).

### 3. Frontend Setup
1. Open the `frontend` folder.
2. Run `npm install` to install dependencies.
3. Ensure the backend is running. The frontend is configured to proxy API requests to `http://localhost:5000` automatically.
4. Start the frontend development server: `npm run dev`.
5. Open your browser to the local URL provided by Vite (e.g., `http://localhost:5173`).

### 4. Running the Complete App
If using completely local environments:
*   Terminal 1: `cd backend && npm run dev`
*   Terminal 2: `cd frontend && npm run dev`

### 5. Deployment Guide
**Backend (Render / Railway / Heroku):**
1. Ensure your MongoDB connection string in your production environment allows external access.
2. Set the `NODE_ENV` to `production`, and `CLIENT_URL` to your future frontend URL.
3. Deploy the backend source block.

**Frontend (Vercel / Netlify):**
1. Important: Since we use a vite proxy in development, for production you must update the `utils/api.js` `baseURL` to point directly to your deployed backend URL.
    * Edit `frontend/src/utils/api.js` and set the `baseURL` conditionally based on environment.
2. Connect your Git repository.
3. Define the Build Command as `npm run build` and the Output Directory as `dist`.

## License
MIT License.
