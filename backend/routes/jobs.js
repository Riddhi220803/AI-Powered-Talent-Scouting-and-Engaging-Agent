import express from "express";
import Job from "../models/Job.js";
import mongoose from "mongoose";

const router = express.Router();

router.get("/", async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: "Database not connected", jobs: [] });
    }
    const jobs = await Job.find().sort({ createdAt: -1 });
    return res.json(jobs);
  } catch (err) {
    console.error("Jobs fetch error:", err?.message || err);
    return res.status(500).json({
      error: err?.message || "Unable to fetch jobs",
      jobs: [],
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      preferredLocation,
      description,
      extractedSkills,
      requiredYears,
      remote,
    } = req.body;

    if (!title || !company || !location || !description) {
      return res.status(400).json({
        error: "Title, company, location, and description are required",
      });
    }

    if (!Array.isArray(extractedSkills) || extractedSkills.length === 0) {
      return res.status(400).json({ error: "At least one skill is required" });
    }

    const created = await Job.create({
      title: title.trim(),
      company: company.trim(),
      location: location.trim(),
      preferredLocation: (preferredLocation || location).trim(),
      description: description.trim(),
      extractedSkills: extractedSkills
        .map((skill) => String(skill).trim())
        .filter(Boolean),
      requiredYears: Number(requiredYears) || 0,
      remote: Boolean(remote),
    });

    return res.status(201).json(created);
  } catch (err) {
    console.error("Job create error:", err?.message || err);
    return res.status(500).json({
      error: err?.message || "Unable to create job",
    });
  }
});

export default router;

