// server/src/controllers/validation.controller.js
import KnowledgeAsset from "../models/KnowledgeAsset.js";
import AuditLog from "../models/AuditLog.js";
import { z } from "zod";

const decisionSchema = z.object({
  decision: z.enum(["Approved", "ChangesRequired"]),
  note: z.string().optional(),
});

export async function queue(req, res) {
  const assets = await KnowledgeAsset.find({
    organizationId: req.user.organizationId,
    validationStatus: "Pending",
  })
    .sort({ createdAt: 1 })
    .limit(50)
    .lean();

  res.json({ assets });
}

export async function decide(req, res) {
  const parsed = decisionSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ message: parsed.error.message });

  const asset = await KnowledgeAsset.findOne({
    _id: req.params.id,
    organizationId: req.user.organizationId,
  });
  if (!asset) return res.status(404).json({ message: "Not found" });

  asset.validationStatus = parsed.data.decision;
  await asset.save();

  await AuditLog.create({
    organizationId: req.user.organizationId,
    actorId: req.user._id,
    action:
      parsed.data.decision === "Approved"
        ? "ASSET_APPROVED"
        : "ASSET_CHANGES_REQUIRED",
    entityType: "KnowledgeAsset",
    entityId: asset._id,
    details: { note: parsed.data.note || "" },
  });

  res.json({ asset });
}
