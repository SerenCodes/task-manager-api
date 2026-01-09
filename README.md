# Task Manager API

This is the backend REST API for the Task Manager application.

It is built with Node.js and Express, and uses MongoDB for data persistence. The API handles creating, retrieving, and deleting tasks.

## Live API
https://task-manager-api-032o.onrender.com

## Tech Stack
- Node.js
- Express
- MongoDB (Atlas)
- Mongoose

## API Endpoints

### Get all tasks
GET /api/tasks

### Create a task
POST /api/tasks

Request body:
```json
{
  "title": "Example task",
  "details": "Optional task details"
}
