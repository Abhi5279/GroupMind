import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, enum: ["leader", "member"] },
  teamId: String,
  skills: [String],
  experience: Number,
  disciplineScore: { type: Number, default: 100 }
});

export default mongoose.model("User", userSchema);
