# Task Management System

## Project Description
A Task Management REST API developed using Node.js, Express.js and MongoDB. It allows users to create, view, update, delete, search and filter tasks through RESTful API endpoints.

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Postman
- dotenv
- Render (Deployment)

## Features
1. Create a new task.
2. View all tasks.
3. View a single task by ID.
4. Update task details.
5. Delete a task.
6. Filter tasks by status.
7. Filter tasks by priority.
8. Search tasks by title.
9. Sort tasks by date.
10. View task statistics.
11. Input validation and error handling.

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/DivyasankariK/task-management-system.git
```

2. Open the project folder:

```bash
cd task-management-system
```

3. Install dependencies:

```bash
npm install
```

4. Configure environment variables:

Create a `.env` file in the root directory using the provided `.env.example` file as a reference.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB Atlas connection string.

```

5. Start the development server:

```bash
npm run dev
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
| GET | /api/tasks?status=Pending | Filter by status |
| GET | /api/tasks?priority=High | Filter by priority |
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

**Default status:** Pending

**Default priority:** Medium

## Postman API Testing

All API endpoints are tested using Postman.

The Postman collection is available in the `postman` folder of this repository.

[View GitHub Repository](https://github.com/DivyasankariK/task-management-system)

## Deployment

- **Database:** MongoDB Atlas
- **Hosting:** Render
- **Live API URL:** https://task-management-system-1goe.onrender.com

## AI Usage Note
AI tools were used for learning, understanding code, debugging and project guidance. The project code was reviewed and tested during development.

## Author
Task Management System – Milestone Project 3