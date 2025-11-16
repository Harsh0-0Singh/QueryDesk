import Ticket from "../models/ticket.model.js";
import Message from "../models/message.model.js";
import { parseEmail } from "../utils/parsers/parseEmail.js";
import { parseWebform } from "../utils/parsers/parseWebForm.js";
import { uploadBufferToCloudinary } from "../utils/cloudinary.js";

// -----------------------------------------------------------------------------
// INBOUND CONTROLLER
// -----------------------------------------------------------------------------
export const inboundController = async (req, res) => {
  const { source, payload } = req.body;
  console.log("Message reaching controller ", payload);

  let standardized;

  switch (source) {
    case "webform":
      standardized = parseWebform(payload);
      break;

    case "whatsapp":
    standardized = payload; // already parsed in webhook
    break;

    case "email":
      standardized = parseEmail(payload);
      break;

    default:
      return res.status(400).json({ error: "Unknown source" });
  }
  console.log("Inbound attachments:", standardized.attachments);
  const ticket = await createOrUpdateTicket(standardized);

  res.json({ success: true, ticket });
};

// -----------------------------------------------------------------------------
// CREATE OR UPDATE TICKET + HANDLE ATTACHMENTS + CATEGORY
// -----------------------------------------------------------------------------
export async function createOrUpdateTicket(data) {
  // 1. Try to find an open ticket for this customer
  let ticket = await Ticket.findOne({
    customerEmail: data.customerEmail,
    status: { $in: ["open", "in-progress", "pending"] }
  });

  // 2. If no ticket exists, create a new one
  if (!ticket) {
    ticket = await Ticket.create({
      subject: data.subject,
      customerEmail: data.customerEmail,
      status: "open",
      priority: "medium"
    });
  }

  // 3. UPLOAD ATTACHMENTS TO CLOUDINARY (if any)
  const uploadedAttachments = data.attachments || [];

  // 4. Categorize the message
  const category = categorizeMessage(data.message);

  // 5. Create the message (ONLY ONCE)
  await Message.create({
    ticketId: ticket._id,
    sender: "customer",
    body: data.message,
    category,
    attachments: uploadedAttachments
  });

  return ticket;
}

// -----------------------------------------------------------------------------
// CATEGORY DETECTION LOGIC
// -----------------------------------------------------------------------------
function categorizeMessage(text) {
  const t = text.toLowerCase();

  if (t.includes("how") || t.includes("what") || t.includes("when") || t.includes("?"))
    return "question";

  if (
    t.includes("broken") ||
    t.includes("not working") ||
    t.includes("issue") ||
    t.includes("problem")
  )
    return "complaint";

  if (t.includes("please") || t.includes("can you") || t.includes("i want"))
    return "request";

  if (t.includes("good") || t.includes("thanks") || t.includes("feedback"))
    return "feedback";

  return "question"; // default fallback
}
