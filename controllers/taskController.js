
const Task = require('../models/taskModel');
const mongoose = require('mongoose');

// Create Task
exports.createTask = async (req, res, next) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    } catch (error) {
        next(error);
    }
};

// Get All Tasks with Search and Filter
exports.getTasks = async (req, res, next) => {
    try {
        const { status, priority, search, sort } = req.query;

        const filter = {};

        if (status) filter.status = status;
        if (priority) filter.priority = priority;

        if (search) {
            filter.title = { $regex: search, $options: 'i' };
        }

        let sorting = { createdAt: -1 };

        if (sort === 'oldest') sorting = { createdAt: 1 };
        if (sort === 'dueDate') sorting = { dueDate: 1 };

        const tasks = await Task.find(filter).sort(sorting);

        res.status(200).json({
            count: tasks.length,
            tasks
        });
    } catch (error) {
        next(error);
    }
};

// Get Single Task
exports.getTask = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

// Update Task
exports.updateTask = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        next(error);
    }
};

// Delete Task
exports.deleteTask = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

// Task Statistics
exports.getStats = async (req, res, next) => {
    try {
        const total = await Task.countDocuments();
        const pending = await Task.countDocuments({ status: 'Pending' });
        const inProgress = await Task.countDocuments({ status: 'In Progress' });
        const completed = await Task.countDocuments({ status: 'Completed' });

        res.status(200).json({
            total,
            pending,
            inProgress,
            completed
        });
    } catch (error) {
        next(error);
    }
};
