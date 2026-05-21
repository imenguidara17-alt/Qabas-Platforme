import User from "../../models/users-model/user_model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
// ─── CREATE ADMIN (protected by secret key) ───────────────────────────────────
export const seedAdmin = async (req, res) => {
  try {
    const { nom, prenom, email, telephone, nationality, password, secret } = req.body;

    if (secret !== process.env.ADMIN_SECRET) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const hashedPWD = await bcrypt.hash(password, 10);
    const admin = new User({
      nom, prenom, email, telephone, nationality,
      password: hashedPWD,
      role: "admin",
    });

    await admin.save();
    const { password: _, ...newAdmin } = admin.toObject();
    res.status(201).json({ model: newAdmin, message: "Admin created successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
// ─── PUBLIC SIGNUP (Parent only) ─────────────────────────────────────────────
export const SignUp = async (req, res) => {
  try {
    const { nom, prenom, email, telephone, nationality, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const hashedPWD = await bcrypt.hash(password, 10);
    const user = new User({
      nom, prenom, email, telephone, nationality,
      password: hashedPWD,
      role: "parent",
    });

    await user.save();
    const { password: _, ...newUser } = user.toObject();
    res.status(201).json({ model: newUser, message: "Account created successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// ─── LOGIN (All roles) ────────────────────────────────────────────────────────
export const login = async (req, res) => {
  try {
    const JWT_SECRET = process.env.JWT_SECRET;
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Incorrect password" });

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    const { password: _, ...userData } = user.toObject();
    res.status(200).json({ token, user: userData });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ─── ADMIN: Create Admin or Teacher ──────────────────────────────────────────
export const createUserByAdmin = async (req, res) => {
  try {
    const { nom, prenom, email, telephone, nationality, password, role } = req.body;

    if (!["admin", "teacher"].includes(role)) {
      return res.status(400).json({ message: "Admin can only create admin or teacher accounts" });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already in use" });

    const hashedPWD = await bcrypt.hash(password, 10);
    const user = new User({ nom, prenom, email, telephone, nationality, password: hashedPWD, role });

    await user.save();
    const { password: _, ...newUser } = user.toObject();
    res.status(201).json({ model: newUser, message: `${role} created successfully` });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// ─── PARENT: Create Student (parent ID auto-linked from JWT) ─────────────────
export const createStudentByParent = async (req, res) => {
  try {
    const { nom, prenom, email, telephone, nationality, password } = req.body;
    const parentId = req.auth.userId; // ← comes from JWT via loggedMiddleware, no need to send it in body

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already in use" });

    const hashedPWD = await bcrypt.hash(password, 10);
    const student = new User({
      nom, prenom, email, telephone, nationality,
      password: hashedPWD,
      role: "student",
      parent: parentId, // ← automatically linked, parent never needs to send this
    });

    await student.save();
    const { password: _, ...newStudent } = student.toObject();
    res.status(201).json({ model: newStudent, message: "Student account created successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
 