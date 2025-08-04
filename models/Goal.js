import mongoose from "mongoose";

const goalSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // Link goal to user
    skillName: { type: String, required: true },
    resourceType: { type: String, enum: ["video", "course", "article"], required: true },
    platform: { type: String, required: true },
    progress: { type: String, enum: ["not started", "in-progress", "completed"], default: "not started" },
    hoursSpent: { type: Number, default: 0 },
    difficulty: { type: Number, min: 1, max: 5 },
    notes: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Goal", goalSchema);
