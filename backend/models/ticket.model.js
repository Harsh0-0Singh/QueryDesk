import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  subject: String,
  customerEmail: String,
  team: String,
  assigneeId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: {
    type: String,
    enum: ["open", "in-progress", "pending", "resolved", "closed"],
    default: "open",
  },
  priority: { type: String, default: "medium" },
},{timestamps:true});

export default mongoose.model("Ticket", ticketSchema);
