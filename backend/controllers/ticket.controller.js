import Ticket from "../models/ticket.model.js";
import Message from "../models/message.model.js";

// ------------------------------------------------------------
// GET /api/tickets
// Fetch all tickets with optional filters & pagination
// ------------------------------------------------------------
export const getAllTickets = async (req, res) => {
  try {
    const {
      status,           // open, pending, in-progress, closed
      priority,         // low, medium, high
      search,           // search by subject or customer email
      page = 1,
      limit = 20,
      sort = "-createdAt" // newest first
    } = req.query;

    const query = {};

    // Filter: status
    if (status) query.status = status;

    // Filter: priority
    if (priority) query.priority = priority;

    // Search (case-insensitive)
    if (search) {
      query.$or = [
        { subject: { $regex: search, $options: "i" } },
        { customerEmail: { $regex: search, $options: "i" } }
      ];
    }

    // Pagination
    const skip = (page - 1) * limit;

    // Fetch tickets
    const tickets = await Ticket.find(query)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    // Total count (for pagination)
    const total = await Ticket.countDocuments(query);

    res.json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      tickets
    });

  } catch (err) {
    console.error("Error fetching tickets:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
};

// ------------------------------------------------------------
// GET /api/messages/:ticketId
// Fetch all messages for a given ticket
// ------------------------------------------------------------
