import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  token: String,
  expiresAt: Date
});

export default mongoose.model("Token", tokenSchema);