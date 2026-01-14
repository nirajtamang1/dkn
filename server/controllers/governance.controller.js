// server/src/controllers/governance.controller.js
import AuditLog from "../models/AuditLog.js";
import CompliancePolicy from "../models/CompliancePolicy.js";
import { z } from "zod";

export async function auditLogs(req, res) {
  const logs = await AuditLog.find({ organizationId: req.user.organizationId })
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();
  res.json({ logs });
}

const policySchema = z.object({
  regionId: z.string(),
  name: z.string().min(2),
  description: z.string().optional(),
  active: z.boolean().optional(),
});

export async function createPolicy(req, res) {
  const parsed = policySchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ message: parsed.error.message });

  const policy = await CompliancePolicy.create({
    organizationId: req.user.organizationId,
    regionId: parsed.data.regionId,
    name: parsed.data.name,
    description: parsed.data.description || "",
    active: parsed.data.active ?? true,
  });

  await AuditLog.create({
    organizationId: req.user.organizationId,
    actorId: req.user._id,
    action: "POLICY_CREATED",
    entityType: "CompliancePolicy",
    entityId: policy._id,
    details: { name: policy.name },
  });

  res.status(201).json({ policy });
}

export async function listPolicies(req, res) {
  const policies = await CompliancePolicy.find({
    organizationId: req.user.organizationId,
  })
    .sort({ createdAt: -1 })
    .lean();
  res.json({ policies });
}
