import express from "express";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Token from "../models/Token.js";
import { sendMagicEmail } from "../utils/sendEmail.js";

const router = express.Router();

const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
};

const verifyPassword = (password, passwordHash) => {
  if (!passwordHash || !passwordHash.includes(":")) return false;
  const [salt, storedHash] = passwordHash.split(":");
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(storedHash, "hex"));
};

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    if (String(password).length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const passwordHash = hashPassword(password);
    const existing = await User.findOne({ email: normalizedEmail });

    if (existing?.passwordHash) {
      return res.status(409).json({ error: "Account already exists for this email" });
    }

    if (existing) {
      existing.name = String(name).trim();
      existing.passwordHash = passwordHash;
      await existing.save();
      return res.status(200).json({
        message: "Registration complete",
        user: { name: existing.name, email: existing.email }
      });
    }

    const created = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash
    });

    return res.status(201).json({
      message: "Registration complete",
      user: { name: created.name, email: created.email }
    });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Unable to register user"
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user || !user.passwordHash) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const isValid = verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const jwtToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      message: "Login successful",
      token: jwtToken,
      user: {
        name: user.name || user.email.split("@")[0],
        email: user.email
      }
    });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Unable to login"
    });
  }
});

// Request magic link
router.post("/magic-link", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ email });
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");

    await Token.create({
      userId: user._id,
      token: hashedToken,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000)
    });

    const link = `${process.env.FRONTEND_URL}/magic?token=${rawToken}`;
    await sendMagicEmail(email, link);

    return res.json({ message: "Magic link sent!" });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Unable to send magic link"
    });
  }
});

// Verify magic link
router.get("/verify", async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) {
      return res.status(400).json({ error: "Token is required" });
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const record = await Token.findOne({ token: hashedToken });

    if (!record || record.expiresAt < new Date()) {
      return res.status(400).json({ error: "Invalid or expired link" });
    }

    await Token.deleteOne({ _id: record._id });

    const user = await User.findById(record.userId);
    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }

    const jwtToken = jwt.sign(
      { userId: record.userId },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({ token: jwtToken, email: user.email });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Unable to verify magic link"
    });
  }
});

export default router;
