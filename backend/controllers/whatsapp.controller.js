import axios from "axios";
import { parseWhatsapp } from "../utils/parsers/parseWhatsapp.js";

export const whatsappWebhook = async (req, res) => {
  try {
    const parsed = await parseWhatsapp(req.body);

    if (!parsed) {
      return res.sendStatus(200);
    }

    // Forward into MAIN inbound controller
    await axios.post(process.env.INBOUND_ENDPOINT, {
      source: "whatsapp",
      payload: parsed
    });

    return res.sendStatus(200);
  } catch (err) {
    console.error("WhatsApp webhook error:", err.message);
    return res.sendStatus(500);
  }
};
