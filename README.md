# Task Manager API

Backend REST API for a multi-user Task Manager application.

This API handles authentication and user-specific task management.  
It is built with Node.js, Express, and MongoDB and deployed on Render.

Live API:
https://task-manager-api-032o.onrender.com


## Tech Stack

- Node.js
- Express
- MongoDB (Atlas)
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt


## Features

- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Protected routes using middleware
- Tasks linked to the logged-in user
- Proper HTTP status codes
- Error handling with try/catch
- Deployed in production


## Authentication

Authentication is handled using JSON Web Tokens (JWT).

When a user logs in or registers:
- A token is generated
- The token must be sent in the Authorization header
- Task routes are protected by middleware

Example header:

Authorization: Bearer <your_token_here>


## API Routes

### Auth

POST /api/auth/register  
POST /api/auth/login  


### Tasks (Protected)

GET /api/tasks  
GET /api/tasks/:id  
POST /api/tasks  
PUT /api/tasks/:id  
PATCH /api/tasks/:id  
DELETE /api/tasks/:id  

All task operations are restricted to the authenticated user.


## Environment Variables

Create a `.env` file in the root directory:

MONGO_URI=your_mongodb_connection_string  
JWT_SECRET=your_secret_key  
PORT=4000  


## Run Locally

npm install  
npm start  

Server runs at:

http://localhost:4000
