import mongoose from "mongoose";

const RegionSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    name: { type: String, required: true },
    networkStability: {
      type: String,
      enum: ["Stable", "Moderate", "Unstable"],
      default: "Stable",
    },
    dataRestrictions: { type: String, default: "" },
  },
  { timestamps: true }
);

RegionSchema.index({ organizationId: 1, name: 1 }, { unique: true });

export default mongoose.model("Region", RegionSchema);
