import express from "express";
import {
  SignUp,
  login,
  createUserByAdmin,
  createStudentByParent,
  seedAdmin,
} from "../../controllers/users-controller/auth_controller.js";
import {
  loggedMiddleware,
  isAdmin,
  isParent,
} from "../../middlewares/auth_middleware.js";

const router = express.Router();

// Public routes
router.post("/signup", SignUp);       // Parent signup only
router.post("/login", login);         // All roles

// Admin routes (must be logged in + admin)
router.post("/create-user", loggedMiddleware, isAdmin, createUserByAdmin);  // Create admin or teacher

// Parent routes (must be logged in + parent)
router.post("/create-student", loggedMiddleware, isParent, createStudentByParent); // Create student
router.post("/seed-admin", seedAdmin);
export default router;   