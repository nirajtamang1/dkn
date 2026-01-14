import mongoose from "mongoose";

const AssetVersionSchema = new mongoose.Schema(
  {
    assetId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "KnowledgeAsset",
      required: true,
      index: true,
    },
    versionNumber: { type: Number, required: true },
    filePath: { type: String, required: true },
    changeNote: { type: String, default: "" },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

AssetVersionSchema.index({ assetId: 1, versionNumber: 1 }, { unique: true });

export default mongoose.model("AssetVersion", AssetVersionSchema);