import Ticket from "../models/ticket.model.js";
import Message from "../models/message.model.js";
import { mailer } from "../utils/email.js";
import { uploadBufferToCloudinary } from "../utils/cloudinary.js";

// -------------------------------------------------------------
// GET ALL MESSAGES FOR A TICKET
// -------------------------------------------------------------
export const getMessagesByTicketId = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const messages = await Message.find({ ticketId }).sort("createdAt");

    res.json({
      success: true,
      count: messages.length,
      messages
    });
  } catch (err) {
    console.error("Fetch messages error:", err);
    res.status(500).json({
      success: false,
      error: "Server error while fetching messages"
    });
  }
};

// -------------------------------------------------------------
// AGENT REPLY TO TICKET (Send Email + Save Message)
// -------------------------------------------------------------
export const replyToTicketMessage = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { message } = req.body;
    const files = req.files || [];

    const ticket = await Ticket.findById(ticketId);
    if (!ticket) {
      return res.status(404).json({
        success: false,
        error: "Ticket not found"
      });
    }

    // -----------------------------------------
    // Upload attachments to Cloudinary
    // -----------------------------------------
    const uploadedAttachments = [];

    for (const file of files) {
      const uploaded = await uploadBufferToCloudinary(
        file.buffer,
        file.originalname,
        file.mimetype
      );

      uploadedAttachments.push({
        filename: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        url: uploaded.secure_url
      });
    }

    // -----------------------------------------
    // Save message locally
    // -----------------------------------------
    const newMessage = await Message.create({
      ticketId,
      sender: "agent",
      body: message,
      attachments: uploadedAttachments,
      category: "agent_reply"
    });

    // -----------------------------------------
    // Send Email to the customer
    // -----------------------------------------
    await mailer.sendMail({
      from: `"QueryDesk Support" <${process.env.AGENT_EMAIL}>`,
      to: ticket.customerEmail,
      subject: `Re: ${ticket.subject}`,
      html: `
        <p>${message}</p>
        <br/>
        <p style="font-size:12px;color:#777;">— Sent from QueryDesk Support</p>
      `,
      attachments: uploadedAttachments.map(a => ({
        filename: a.filename,
        path: a.url
      }))
    });

    res.json({
      success: true,
      message: newMessage
    });

  } catch (err) {
    console.error("Agent reply error:", err);
    res.status(500).json({
      success: false,
      error: "Server error during agent reply"
    });
  }
};
