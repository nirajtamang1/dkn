// server/src/controllers/training.controller.js
import TrainingProgram from "../models/TrainingProgram.js";
import AuditLog from "../models/AuditLog.js";
import { z } from "zod";

const trainingSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  scheduledAt: z.string().optional(),
});

export async function createTraining(req, res) {
  const parsed = trainingSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ message: parsed.error.message });

  const training = await TrainingProgram.create({
    organizationId: req.user.organizationId,
    title: parsed.data.title,
    description: parsed.data.description || "",
    createdBy: req.user._id,
    scheduledAt: parsed.data.scheduledAt
      ? new Date(parsed.data.scheduledAt)
      : undefined,
  });

  await AuditLog.create({
    organizationId: req.user.organizationId,
    actorId: req.user._id,
    action: "TRAINING_CREATED",
    entityType: "TrainingProgram",
    entityId: training._id,
    details: { title: training.title },
  });

  res.status(201).json({ training });
}

export async function listTraining(req, res) {
  const trainings = await TrainingProgram.find({
    organizationId: req.user.organizationId,
  })
    .sort({ scheduledAt: -1, createdAt: -1 })
    .lean();
  res.json({ trainings });
}
