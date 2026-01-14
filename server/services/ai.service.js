// server/src/services/ai.service.js
export function autoTag({ title, description, category }) {
  const base = `${title} ${description} ${category}`.toLowerCase();
  const candidates = [
    "compliance",
    "template",
    "onboarding",
    "training",
    "audit",
    "search",
    "collaboration",
    "policy",
  ];
  const tags = candidates.filter((t) => base.includes(t));
  const words = base.split(/\W+/).filter(Boolean);
  for (const w of words) {
    if (w.length >= 6 && tags.length < 8) tags.push(w);
  }
  return Array.from(new Set(tags)).slice(0, 8);
}

export function recommendForUser({ user, asset }) {
  const u = new Set((user.expertise || []).map((x) => x.toLowerCase()));
  const a = new Set((asset.tags || []).map((x) => x.toLowerCase()));
  let overlap = 0;
  for (const t of a) if (u.has(t)) overlap++;
  const score = a.size ? overlap / a.size : 0;
  return { relevance: Number(score.toFixed(2)) };
}
