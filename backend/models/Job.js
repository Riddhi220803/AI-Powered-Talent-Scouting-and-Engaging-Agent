import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    preferredLocation: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    extractedSkills: [{ type: String, required: true, trim: true }],
    requiredYears: { type: Number, required: true, min: 0 },
    remote: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);

