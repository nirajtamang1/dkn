// server/src/models/KnowledgeAsset.js
import mongoose from "mongoose";

const KnowledgeAssetSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    regionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Region",
      required: true,
    },

    title: { type: String, required: true },
    category: { type: String, default: "General" },
    description: { type: String, default: "" },

    tags: [{ type: String, index: true }],

    validationStatus: {
      type: String,
      enum: ["Pending", "Approved", "ChangesRequired"],
      default: "Pending",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    currentVersion: { type: Number, default: 1 },

    redundancyScore: { type: Number, default: 0 },
    recommendedToRoles: [{ type: String }],
  },
  { timestamps: true }
);

KnowledgeAssetSchema.index({
  title: "text",
  description: "text",
  tags: "text",
});

export default mongoose.model("KnowledgeAsset", KnowledgeAssetSchema);
