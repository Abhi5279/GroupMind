import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
  memberId: String,
  taskId: String,
  subtaskTitle: String,
  reason: String,
  status: { type: String, default: "pending" },
  leaderResponse: String
});

export default mongoose.model("Complaint", complaintSchema);
