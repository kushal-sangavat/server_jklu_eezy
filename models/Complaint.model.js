import mongoose from "mongoose";

const ComplaintSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  category: String,
  title: String,
  description: String,
  status: {
    type: String,
    default: "Open" // Open or Resolved
  },
  date: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Complaint", ComplaintSchema);
