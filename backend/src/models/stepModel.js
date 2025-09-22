import mongoose from "mongoose";

const stepSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  status: { type: String, enum: ["interested", "applied"], default: "interested" }
}, { timestamps: true });

export default mongoose.model("Step", stepSchema);
