// server/src/models/TrainingProgram.js
import mongoose from "mongoose";

const TrainingProgramSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    scheduledAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("TrainingProgram", TrainingProgramSchema);
