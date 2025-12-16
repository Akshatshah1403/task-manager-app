# Frontend Developer Task

## Project Overview
This project is built as part of the Frontend Developer Intern assignment.

## Structure
- frontend/ : React or Next.js frontend
- backend/  : Node.js + Express backend

## Steps Completed
- A. Understood assignment requirements
- B. Chosen tech stack
- C. Created GitHub-ready project structure
- D. Defined clean folder structure

## API Endpoints (Overview)

### Auth
- POST /api/auth/register – Register user
- POST /api/auth/login – Login user (JWT)

### User
- GET /api/users/profile – Get logged-in user profile
- PUT /api/users/profile – Update profile

### Tasks
- POST /api/tasks – Create task
- GET /api/tasks – Get tasks (search & filter)
- PUT /api/tasks/:id – Update task
- DELETE /api/tasks/:id – Delete task

All protected routes require:
Authorization: Bearer <JWT_TOKEN>

## Security Practices

- Passwords are hashed using **bcrypt** before storing in the database.
- Authentication is implemented using **JWT (JSON Web Tokens)**.
- Protected routes are secured using JWT middleware.
- Sensitive configuration values (JWT secret, DB URI) are stored in **environment variables**.
- User-specific data access is enforced (users can only access their own tasks).
- Basic input validation is performed on both authentication and CRUD APIs.

## Scalability & Architecture

- The backend follows a **modular architecture** with separate folders for routes, controllers, models, and middleware.
- APIs are structured to support future **API versioning** (e.g., `/api/v1`).
- MongoDB schemas are designed to support growth and indexing if required.
- The frontend is organized into **pages, components, auth, and api layers** for maintainability.
- Axios interceptors are used for centralized request handling.
- The project can be easily containerized using Docker for production deployment.

