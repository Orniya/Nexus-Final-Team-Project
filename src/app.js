import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";
import questionRoutes from "./routes/question.routes.js";
import answerRoutes from "./routes/answer.routes.js";
import commentRoutes from "./routes/comment.routes.js";
import voteRoutes from "./routes/vote.routes.js";
import tagRoutes from "./routes/tag.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

// Security middleware
app.use(helmet());

// Allow cross-origin requests
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  })
);

// Parse incoming JSON requests
app.use(express.json());

// Limit repeated requests to protect the API
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: {
    message: "Too many requests. Please try again later.",
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again later.",
  },
});

app.use(limiter);

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/questions", answerRoutes);
app.use("/api", commentRoutes);
app.use("/api", voteRoutes);
app.use("/api/tags", tagRoutes);
app.use("/api/users", userRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Basic API health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to KnowledgeHub API!",
  });
});

app.use(errorHandler);




export default app;