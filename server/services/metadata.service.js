// server/src/services/metadata.service.js
export function extractBasicMetadata({ title, category, description }) {
  return {
    title: (title || "").trim(),
    category: (category || "General").trim(),
    description: (description || "").trim(),
  };
}
