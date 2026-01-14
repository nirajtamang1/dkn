// server/src/controllers/assets.controller.js
import { z } from "zod";
import KnowledgeAsset from "../models/KnowledgeAsset.js";
import AssetVersion from "../models/AssetVersion.js";
import AuditLog from "../models/AuditLog.js";
import { extractBasicMetadata } from "../services/metadata.service.js";
import { autoTag } from "../services/ai.service.js";
import { computeRedundancy } from "../services/redundancy.service.js";

const createAssetSchema = z.object({
  title: z.string().min(2),
  category: z.string().optional(),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export async function createAsset(req, res) {
  if (!req.file) return res.status(400).json({ message: "File required" });

  const parsed = createAssetSchema.safeParse(
    req.body?.payload ? JSON.parse(req.body.payload) : req.body
  );
  if (!parsed.success)
    return res.status(400).json({ message: parsed.error.message });

  const meta = extractBasicMetadata(parsed.data);
  const userTags = (parsed.data.tags || [])
    .map((t) => t.trim())
    .filter(Boolean);
  const aiTags = autoTag(meta);
  const tags = Array.from(new Set([...userTags, ...aiTags])).slice(0, 12);

  const asset = await KnowledgeAsset.create({
    organizationId: req.user.organizationId,
    regionId: req.user.regionId,
    title: meta.title,
    category: meta.category,
    description: meta.description,
    tags,
    createdBy: req.user._id,
    validationStatus: "Pending",
    currentVersion: 1,
  });

  await AssetVersion.create({
    assetId: asset._id,
    versionNumber: 1,
    filePath: req.file.path,
    changeNote: "Initial upload",
    createdBy: req.user._id,
  });

  const redundancyScore = await computeRedundancy({
    organizationId: req.user.organizationId,
    title: asset.title,
    tags: asset.tags,
    excludeAssetId: asset._id,
  });

  asset.redundancyScore = redundancyScore;
  await asset.save();

  await AuditLog.create({
    organizationId: req.user.organizationId,
    actorId: req.user._id,
    action: "ASSET_CREATED",
    entityType: "KnowledgeAsset",
    entityId: asset._id,
    details: { redundancyScore },
  });

  res.status(201).json({ asset });
}

export async function getAsset(req, res) {
  const asset = await KnowledgeAsset.findOne({
    _id: req.params.id,
    organizationId: req.user.organizationId,
  }).lean();
  if (!asset) return res.status(404).json({ message: "Not found" });

  const versions = await AssetVersion.find({ assetId: asset._id })
    .sort({ versionNumber: -1 })
    .lean();

  res.json({ asset, versions });
}

export async function listMyAssets(req, res) {
  const assets = await KnowledgeAsset.find({
    organizationId: req.user.organizationId,
    createdBy: req.user._id,
  })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  res.json({ assets });
}
