import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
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

    fullName: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    passwordHash: { type: String, required: true },

    role: {
      type: String,
      enum: [
        "Consultant",
        "SeniorConsultant",
        "KnowledgeChampion",
        "Leadership",
        "GovernanceCouncil",
        "SystemAdmin",
      ],
      default: "Consultant",
    },

    expertise: [{ type: String, index: true }],
    points: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
