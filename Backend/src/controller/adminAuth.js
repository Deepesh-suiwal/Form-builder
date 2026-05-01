import Admin from "../models/Admin.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

// ✅ Setup First Admin
export const setupFirstAdmin = async (req, res) => {
  try {
    const { email, fullName, password } = req.body;

    // 🔹 Basic validation
    if (!email || !password) {
      return res.status(400).json({
        message: "email and password are required",
      });
    }

    // 🔹 Check if admin already exists
    const adminCount = await Admin.countDocuments();
    if (adminCount > 0) {
      return res.status(403).json({
        message: "Admin already exists",
      });
    }

    // 🔹 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🔹 Create admin
    const admin = await Admin.create({
      email,
      fullName,
      password: hashedPassword,
      role: "ADMIN",
    });

    return res.status(201).json({
      message: "First admin created successfully",
      adminId: admin._id,
    });
  } catch (error) {
    console.error("SETUP FIRST ADMIN ERROR:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

// ✅ Admin Login
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔹 Validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // 🔹 Find admin + include password
    const admin = await Admin.findOne({ email }).select("+password");

    if (!admin) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // 🔹 Compare password
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // 🔹 Generate JWT token (30 min)
    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role,
      },
      env.JWT_SECRET,
      {
        expiresIn: "30m",
      },
    );

    res.cookie("adminAccessToken", token, {
      httpOnly: true, // JS access nahi kar sakta
      secure: env.NODE_ENV === "production", // 👉 production me true (HTTPS)
      sameSite: env.NODE_ENV === "production" ? "none" : "strict", // CSRF protection
      maxAge: 30 * 60 * 1000, // 30 min
    });

    return res.status(200).json({
      message: "Login successful",

      admin: {
        id: admin._id,
        email: admin.email,
        fullName: admin.fullName,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return res.status(500).json({
      message: "Server error",
    });
  }
};

export const checkAdminToken = async (req, res) => {
  console.log("first");
  try {
    // 1️⃣ get token from cookie
    const token = req.cookies?.adminAccessToken;

    console.log(token);

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // 2️⃣ verify token
    let payload;
    try {
      payload = jwt.verify(token, env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "Invalid token" });
    }

    // 3️⃣ check role/type
    if (payload.role !== "ADMIN") {
      return res.status(403).json({ message: "Forbidden" });
    }

    // 4️⃣ find admin
    const admin = await Admin.findById(payload.id);
    console.log(admin);

    if (!admin) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // 5️⃣ success
    return res.status(200).json({
      success: true,
      admin: {
        adminId: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("CHECK ADMIN TOKEN ERROR:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};
