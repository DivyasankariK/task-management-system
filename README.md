# Task Management System

## Project Description
A Task Management REST API developed using Node.js, Express.js and MongoDB. It allows users to create, view, update, delete, search and filter tasks.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Postman
- dotenv

## Features
1. Create a new task.
2. View all tasks.
3. View a single task.
4. Update task details.
5. Delete a task.
6. Filter tasks by status.
7. Filter tasks by priority.
8. Search tasks by title.
9. Sort tasks by date.
10. View task statistics.
11. Input validation and error handling.

## Installation and Setup

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the server:

```bash
npx nodemon server.js
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | Server status |
| POST | /api/tasks | Create task |
| GET | /api/tasks | View all tasks |
| GET | /api/tasks/:id | View one task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks?status=Pending | Filter status |
| GET | /api/tasks?priority=High | Filter priority |
| GET | /api/tasks?search=assignment | Search tasks |
| GET | /api/tasks?sort=latest | Sort tasks |
| GET | /api/tasks/stats | Task statistics |

## Database Fields
- title
- description
- status
- priority
- dueDate
- createdAt
- updatedAt

Default status: Pending

Default priority: Medium

## Testing
All API endpoints are tested using Postman.

## Deployment
- Database: MongoDB Atlas
- Hosting: Render
- Live API URL: To be added after deployment.

## AI Usage Note
AI tools were used for learning, understanding code, debugging and project guidance. The project code was reviewed and tested during development.

## Author
Task Management System – Milestone Project 3
