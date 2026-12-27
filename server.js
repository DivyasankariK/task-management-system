
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Connect MongoDB
connectDB();

// Home route
app.get('/', (req, res) => {
    res.json({
        message: "Task Management API is running"
    });
});

// Task routes
app.use('/api/tasks', require('./routes/taskRoutes'));

// Error handling
app.use(require('./middleware/errorMiddleware'));

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
