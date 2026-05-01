import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";

//middlewares
import { errorHandler } from "./middlewares/error.middleware.js";

//config
import { env } from "./config/env.js";

//routes
import adminFormRoutes from "./routes/formRoutes.js";

import userFormRoutes from "./routes/responseRoutes.js";
import adminAuthRoutes from "./routes/adminAuth.js";

dotenv.config();

const app = express();

app.use(helmet()); // 🔒 security headers

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(compression());
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Swagger docs
// app.use("/api-docs", swaggerUiServe, swaggerUiSetup);

// Admin routes
app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/forms", adminFormRoutes);

// User routes
app.use("/api/user/forms", userFormRoutes);

// =======================
// HEALTH CHECK
// =======================

app.get("/", (req, res) => {
  res.json({
    status: 200,
    message: "Backend Running 🚀",
    environment: env.NODE_ENV,
  });
});

// =======================
// 404
// =======================

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});
// GLOBAL ERROR HANDLER
app.use(errorHandler);

export default app;
