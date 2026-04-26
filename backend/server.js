import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.js";
import jobsRoutes from "./routes/jobs.js";
import statsRoutes from "./routes/stats.js";
import aiRoutes from "./routes/ai.js";
import Job from "./models/Job.js";
import { defaultJobs } from "./data/defaultJobs.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/jobs", jobsRoutes);
app.use("/stats", statsRoutes);
app.use("/ai", aiRoutes);

// Health check endpoint
app.get("/health", (_req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatus = dbState === 1 ? "connected" : "disconnected";
  res.json({ status: "ok", db: dbStatus });
});

const seedDefaultJobs = async () => {
  try {
    const operations = defaultJobs.map((job) => ({
      updateOne: {
        filter: { title: job.title, company: job.company },
        update: { $setOnInsert: job },
        upsert: true,
      },
    }));

    if (operations.length > 0) {
      await Job.bulkWrite(operations, { ordered: false });
    }
  } catch (err) {
    console.error("Failed to seed default jobs:", err.message);
  }
};

// Global error handler
app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err?.message || err);
  res.status(err?.status || 500).json({
    error: err?.message || "Internal server error",
  });
});

// Handle 404s gracefully
app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Process-level error handlers
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err?.message || err);
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
});

// Mongoose connection events
mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err.message);
});

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
    await seedDefaultJobs();
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server running on ${port}`));
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });
