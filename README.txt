# Skillstack Backend

## Description
This backend powers **Skillstack**, an app to track your skills enhancement journey and add new skill goals. It provides authentication and CRUD APIs to manage skill goals and insights.

## Technologies Used
- Node.js
- Express.js
- JWT for authentication
- MongoDB / Mongoose (assumed; update if different)

## Setup / Installation
1. Clone the repo:
   ```bash
   git clone https://github.com/yourusername/your-backend-repo.git

2.Navigate to the project directory:
cd skillstack-backend-repo
3.Install Dependencies
npm install

The following were the dependencies used :
    "bcrypt": "^6.0.0",
    "cors": "^2.8.5",
    "dotenv": "^17.2.1",
    "express": "^5.1.0",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.17.0"
"nodemon": "^3.1.10" (dev dependency)

4.Create a .env file in the root with these environment variables:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

5.Start the server:
npm start

API Endpoints
🔑 Authentication APIs
 Signup (Register New User)
Endpoint:
POST http://localhost:5000/api/auth/signup

Body (JSON):

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}

Response:
{
  "message": "Signup successful",
  "user": {
    "id": "64f2a7b8b1234a...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

 Login (Authenticate User)
Endpoint:
POST http://localhost:5000/api/auth/login

Body (JSON):

{
  "email": "john@example.com",
  "password": "123456"
}

Response(200)
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f2a7b8b1234a...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}

Goals (Skill Tracking) APIs
 Add a New Learning Goal
Endpoint:
POST http://localhost:5000/api/goals

Headers:
Authorization: Bearer <token>

Body (JSON):

{
  "skillName": "React Basics",
  "resourceType": "course",
  "platform": "Udemy",
  "status": "started",
  "hoursSpent": 2,
  "difficulty": "medium",
  "notes": "Learning about components and props"
}
 Get All Goals (Dashboard View)
Endpoint:
GET http://localhost:5000/api/goals

Headers:
Authorization: Bearer <token>

Response (200):


[
  {
    "_id": "64f2b9d7c3217e...",
    "skillName": "React Basics",
    "resourceType": "course",
    "platform": "Udemy",
    "status": "started",
    "hoursSpent": 2,
    "difficulty": "medium",
    "notes": "Learning about components and props",
    "createdAt": "2025-08-03T08:45:21.000Z"
  }
]
Update Progress of a Goal
Endpoint:
PUT http://localhost:5000/api/goals/:id
(Replace :id with goal ID)

Headers:
Authorization: Bearer <token>

Body (JSON):

{
  "status": "in-progress",
  "hoursSpent": 5,
  "notes": "Completed React hooks section"
}
Response (200):
{
  "message": "Goal updated successfully",
  "updatedGoal": {
    "_id": "64f2b9d7c3217e...",
    "status": "in-progress",
    "hoursSpent": 5,
    "notes": "Completed React hooks section"
  }
}
Delete a Goal
Endpoint:
DELETE http://localhost:5000/api/goals/:id
(Replace :id with goal ID)

Headers:
Authorization: Bearer <token>

Response (200):

{
  "message": "Goal deleted successfully"
}

Usage
Test your APIs with Postman or connect them with your frontend app.

Contributing
Feel free to fork and create pull requests to improve the backend.

License
MIT License


Created by Ann Resmy Joseph


