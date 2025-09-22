import mongoose from "mongoose";

const supportSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },   // "call" or "email"
    contact: { type: String, required: true } // phone/email
  },
  { timestamps: true }
);

export default mongoose.model("Support", supportSchema);
