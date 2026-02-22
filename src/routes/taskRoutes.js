const express = require("express");

const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  patchTask,
  deleteTask
} = require("../controllers/taskController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Protect ALL task routes
router.get("/", protect, getTasks);
router.get("/:id", protect, getTaskById);
router.post("/", protect, createTask);
router.put("/:id", protect, updateTask);
router.patch("/:id", protect, patchTask);
router.delete("/:id", protect, deleteTask);

module.exports = router;

