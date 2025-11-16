import mongoose from "mongoose"
const messageSchema = new mongoose.Schema({
  ticketId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Ticket",
    required: true
  },

  body: {
    type: String,
    required: true
  },

  sender: {
    type: String,
    enum: ["customer", "agent", "system"],
    required: true
  },

  category: {
    type: String,
    enum: [
      "question",
      "complaint",
      "request",
      "feedback",
      "agent_reply",
      "system"
    ],
    required: true
  },

  attachments: [
    {
      filename: String,
      mimeType: String,
      size: Number,
      url: String   // store cloud url if uploaded
    }
  ]
},{timestamps:true});

export default mongoose.model("Message", messageSchema);