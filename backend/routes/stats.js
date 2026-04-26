import express from "express";
import User from "../models/User.js";
import Job from "../models/Job.js";
import mongoose from "mongoose";

const router = express.Router();

router.get("/overview", async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        error: "Database not connected",
        totalUsers: 0,
        totalJobs: 0,
        recentUsers7d: 0,
        recentJobs7d: 0,
      });
    }

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [totalUsers, totalJobs, recentUsers7d, recentJobs7d] = await Promise.all([
      User.countDocuments().catch(() => 0),
      Job.countDocuments().catch(() => 0),
      User.countDocuments({ createdAt: { $gte: sevenDaysAgo } }).catch(() => 0),
      Job.countDocuments({ createdAt: { $gte: sevenDaysAgo } }).catch(() => 0),
    ]);

    return res.json({
      totalUsers,
      totalJobs,
      recentUsers7d,
      recentJobs7d,
    });
  } catch (err) {
    console.error("Stats overview error:", err?.message || err);
    return res.status(500).json({
      error: err?.message || "Unable to fetch dashboard stats",
      totalUsers: 0,
      totalJobs: 0,
      recentUsers7d: 0,
      recentJobs7d: 0,
    });
  }
});

export default router;

