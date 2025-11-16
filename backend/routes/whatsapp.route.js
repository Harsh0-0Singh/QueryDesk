import express from "express";
import { whatsappWebhook } from "../controllers/whatsapp.controller.js";

const router = express.Router();

router.post("/", whatsappWebhook); // WhatsApp webhook endpoint

export default router;
