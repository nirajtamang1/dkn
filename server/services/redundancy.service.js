// server/src/services/redundancy.service.js
import KnowledgeAsset from "../models/KnowledgeAsset.js";

export async function computeRedundancy({
  organizationId,
  title,
  tags,
  excludeAssetId,
}) {
  const candidates = await KnowledgeAsset.find({
    organizationId,
    _id: { $ne: excludeAssetId },
  })
    .select("title tags")
    .limit(200)
    .lean();

  const titleWords = new Set(
    (title || "").toLowerCase().split(/\W+/).filter(Boolean)
  );
  const tagSet = new Set((tags || []).map((t) => t.toLowerCase()));

  let best = 0;
  for (const c of candidates) {
    const cw = new Set(
      (c.title || "").toLowerCase().split(/\W+/).filter(Boolean)
    );
    const ct = new Set((c.tags || []).map((t) => t.toLowerCase()));

    let wOverlap = 0;
    for (const w of cw) if (titleWords.has(w)) wOverlap++;

    let tOverlap = 0;
    for (const t of ct) if (tagSet.has(t)) tOverlap++;

    const wScore = cw.size ? wOverlap / cw.size : 0;
    const tScore = ct.size ? tOverlap / ct.size : 0;
    const score = 0.5 * wScore + 0.5 * tScore;
    if (score > best) best = score;
  }

  return Number(best.toFixed(2));
}
