# CampusHire — Job & Internship Portal 🎓💼

A full-stack MERN web application for campus placements. Students can browse and apply to jobs; recruiters can post jobs and manage applicants.

## Tech Stack

| Layer          | Technology                                    |
| -------------- | --------------------------------------------- |
| Frontend       | React.js, React Router, Tailwind CSS          |
| State Mgmt     | React Context (auth) + Redux Toolkit (jobs)   |
| Backend        | Node.js, Express.js                           |
| Database       | MongoDB with Mongoose                         |
| Authentication | JWT + bcrypt                                  |
| File Upload    | Multer (resume PDFs)                          |
| Icons          | Lucide React                                  |

## Project Structure

```
CampusHire/
├── backend/
│   ├── controllers/       # Route handlers (auth, jobs, applications, saved-jobs)
│   ├── middleware/         # authMiddleware (JWT) + roleMiddleware
│   ├── models/            # Mongoose schemas (User, Job, Application, SavedJob)
│   ├── routes/            # Express route definitions
│   ├── uploads/           # Uploaded resume files (PDF)
│   ├── server.js          # Entry point — Express + MongoDB connection
│   ├── .env.example       # Environment variable template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/           # Axios API functions (auth, jobs, applications, saved-jobs)
│   │   ├── components/    # Reusable UI components (Navbar, JobCard, StatusBadge, etc.)
│   │   ├── context/       # React Context for authentication
│   │   ├── pages/         # Page components (Home, Login, Jobs, Dashboard, etc.)
│   │   ├── redux/         # Redux Toolkit store + jobsSlice
│   │   ├── App.jsx        # Root component with routes
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles + Tailwind directives
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## Features

### Student
- Browse all jobs with search (by title) and filters (by type, location)
- View detailed job descriptions
- Apply to jobs with one click
- Save/bookmark jobs for later
- Track application status (Applied → Shortlisted → Selected/Rejected)
- Edit profile, skills, education, and upload resume (PDF)

### Recruiter
- Dashboard with all posted jobs
- Create, edit, and delete job postings
- View list of applicants for each job
- Change applicant status via dropdown

## Setup Instructions

### Prerequisites
- **Node.js** (v18 or later)
- **MongoDB** (running locally on port 27017, or a MongoDB Atlas connection string)

### 1. Clone / Download the project

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create your .env file (copy from example)
cp .env.example .env

# Edit .env if needed (e.g., change MongoDB URI for Atlas)

# Start the backend server
npm run dev
```

The backend will start on **http://localhost:5000**.

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The frontend will start on **http://localhost:5173**.

### 4. Environment Variables

Create a `.env` file in the `backend/` folder with:

```env
MONGO_URI=mongodb://localhost:27017/campushire
JWT_SECRET=your_secret_key_here
PORT=5000
```

## API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint    | Description         | Auth |
| ------ | ----------- | ------------------- | ---- |
| POST   | `/signup`   | Register new user   | No   |
| POST   | `/login`    | Login, get JWT      | No   |
| GET    | `/profile`  | Get current profile | Yes  |
| PUT    | `/profile`  | Update profile      | Yes  |
| POST   | `/resume`   | Upload resume PDF   | Yes  |

### Jobs (`/api/jobs`)
| Method | Endpoint             | Description          | Auth     |
| ------ | -------------------- | -------------------- | -------- |
| GET    | `/`                  | List all jobs        | No       |
| GET    | `/:id`               | Get job by ID        | No       |
| GET    | `/recruiter/my-jobs` | Recruiter's jobs     | Recruiter|
| POST   | `/`                  | Create job           | Recruiter|
| PUT    | `/:id`               | Update job           | Recruiter|
| DELETE | `/:id`               | Delete job           | Recruiter|

### Applications (`/api/applications`)
| Method | Endpoint         | Description            | Auth     |
| ------ | ---------------- | ---------------------- | -------- |
| POST   | `/:jobId`        | Apply to a job         | Student  |
| GET    | `/my`            | My applications        | Student  |
| GET    | `/job/:jobId`    | Applicants for a job   | Recruiter|
| PUT    | `/:id/status`    | Update applicant status| Recruiter|

### Saved Jobs (`/api/saved-jobs`)
| Method | Endpoint        | Description          | Auth    |
| ------ | --------------- | -------------------- | ------- |
| POST   | `/:jobId`       | Toggle save/unsave   | Student |
| GET    | `/`             | List saved jobs      | Student |
| GET    | `/check/:jobId` | Check if saved       | Student |

## License

This project is for educational purposes (BTech project).
