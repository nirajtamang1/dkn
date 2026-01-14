// server/src/models/Project.js
import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    name: { type: String, required: true },
    description: { type: String, default: "" },
    consultants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    assetRefs: [
      { type: mongoose.Schema.Types.ObjectId, ref: "KnowledgeAsset" },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Project", ProjectSchema);
