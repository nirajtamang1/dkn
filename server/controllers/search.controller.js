// server/src/controllers/search.controller.js
import KnowledgeAsset from "../models/KnowledgeAsset.js";
import User from "../models/User.js";
import { recommendForUser } from "../services/ai.service.js";

export async function search(req, res) {
  const q = (req.query.q || "").trim();
  const tag = (req.query.tag || "").trim();
  const status = (req.query.status || "").trim();

  const filter = { organizationId: req.user.organizationId };
  if (status) filter.validationStatus = status;
  if (tag) filter.tags = tag;

  const query = q ? { $text: { $search: q } } : {};
  const results = await KnowledgeAsset.find({ ...filter, ...query })
    .sort(q ? { score: { $meta: "textScore" } } : { createdAt: -1 })
    .limit(30)
    .lean();

  const user = await User.findById(req.user._id).lean();
  const withRelevance = results.map((a) => ({
    ...a,
    recommendation: recommendForUser({ user, asset: a }),
  }));

  res.json({ results: withRelevance });
}
