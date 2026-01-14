// server/src/controllers/auth.controller.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import User from "../models/User.js";

const registerSchema = z.object({
  organizationId: z.string(),
  regionId: z.string(),
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z
    .enum([
      "Consultant",
      "SeniorConsultant",
      "KnowledgeChampion",
      "Leadership",
      "GovernanceCouncil",
      "SystemAdmin",
    ])
    .optional(),
  expertise: z.array(z.string()).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

function sign(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

export async function register(req, res) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ message: parsed.error.message });

  const {
    organizationId,
    regionId,
    fullName,
    email,
    password,
    role,
    expertise,
  } = parsed.data;

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email already exists" });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    organizationId,
    regionId,
    fullName,
    email,
    passwordHash,
    role: role || "Consultant",
    expertise: expertise || [],
  });

  res.json({
    token: sign(user._id.toString()),
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
}

export async function login(req, res) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ message: parsed.error.message });

  const { email, password } = parsed.data;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  res.json({
    token: sign(user._id.toString()),
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
}

export async function me(req, res) {
  res.json({ user: req.user });
}
