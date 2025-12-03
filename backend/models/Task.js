import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  leaderId: String,
  teamId: String,
  deadline: Date,
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  assignedToName: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  isMainTask: { type: Boolean, default: false },
  parentTask: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Task",
  },
  reason: String,
  status: { type: String, default: "pending" },
  complaintRaised: { type: Boolean, default: false },
});

export default mongoose.model("Task", taskSchema);
