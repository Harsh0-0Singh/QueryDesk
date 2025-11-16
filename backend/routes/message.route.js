import express from "express";
import multer from "multer";
import { getMessagesByTicketId, replyToTicketMessage } 
  from "../controllers/message.controller.js";

const upload = multer(); // memory storage

const router = express.Router();

// Get all messages for a ticket
router.get("/:ticketId", getMessagesByTicketId);

// Agent reply (send mail + save message)
router.post("/reply/:ticketId", upload.array("attachments"), replyToTicketMessage);

export default router;
