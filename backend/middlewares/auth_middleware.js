import jwt from "jsonwebtoken";
import User from "../models/users-model/user_model.js";
export const loggedMiddleware = async (req, res, next) => {
  try {
    const JWT_SECRET = process.env.JWT_SECRET; // ← read here, inside the function
    const token = req.headers.authorization && req.headers.authorization.split(" ")[1];

    if (!token) return res.status(401).json({ error: "No token provided" });

    const decodedToken = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decodedToken.userId);
    if (!user) return res.status(401).json({ error: "User does not exist" });

    req.auth = { userId: decodedToken.userId, role: user.role };
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ error: "Invalid token" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const isAdmin = (req, res, next) => {
  try {
    if (req.auth.role === "admin") next();
    else res.status(403).json({ error: "Access denied: Admins only" });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

export const isTeacher = (req, res, next) => {
  try {
    if (req.auth.role === "teacher") next();
    else res.status(403).json({ error: "Access denied: Teachers only" });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

export const isParent = (req, res, next) => {
  try {
    if (req.auth.role === "parent") next();
    else res.status(403).json({ error: "Access denied: Parents only" });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

export const isStudent = (req, res, next) => {
  try {
    if (req.auth.role === "student") next();
    else res.status(403).json({ error: "Access denied: Students only" });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};