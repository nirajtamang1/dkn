// server/src/controllers/org.controller.js
import Organization from "../models/Organization.js";
import Region from "../models/Region.js";
import { z } from "zod";

const orgSchema = z.object({
  name: z.string().min(2),
  headquarters: z.string().optional(),
});

const regionSchema = z.object({
  organizationId: z.string(),
  name: z.string().min(2),
  networkStability: z.enum(["Stable", "Moderate", "Unstable"]).optional(),
  dataRestrictions: z.string().optional(),
});

export async function createOrg(req, res) {
  const parsed = orgSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ message: parsed.error.message });

  const org = await Organization.create({
    name: parsed.data.name,
    headquarters: parsed.data.headquarters || "",
  });

  res.status(201).json({ organization: org });
}

export async function listOrgs(req, res) {
  const orgs = await Organization.find().sort({ createdAt: -1 }).lean();
  res.json({ organizations: orgs });
}

export async function createRegion(req, res) {
  const parsed = regionSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ message: parsed.error.message });

  const region = await Region.create({
    organizationId: parsed.data.organizationId,
    name: parsed.data.name,
    networkStability: parsed.data.networkStability || "Stable",
    dataRestrictions: parsed.data.dataRestrictions || "",
  });

  res.status(201).json({ region });
}

export async function listRegions(req, res) {
  const organizationId = req.query.organizationId;
  const filter = organizationId ? { organizationId } : {};
  const regions = await Region.find(filter).sort({ name: 1 }).lean();
  res.json({ regions });
}
