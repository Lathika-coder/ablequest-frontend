import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String, // hashed in real app
});

export default mongoose.model("User", userSchema);
