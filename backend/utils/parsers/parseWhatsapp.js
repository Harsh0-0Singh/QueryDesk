import { downloadWhatsappMedia } from "../whatsapp/downloadMedia.js";

export async function parseWhatsapp(payload) {
  const msg =
    payload.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

  if (!msg) return null;

  let text = "";
  let attachments = [];

  if (msg.type === "text") {
    text = msg.text.body;
  }

  if (msg.type === "image") {
    text = "[Image received]";

    const media = await downloadWhatsappMedia(msg.image.id);

    attachments.push({
      filename: msg.image.id + ".jpg",
      mimeType: media.mimeType,
      size: media.size,
      buffer: media.buffer
    });
  }

  if (msg.type === "document") {
    text = `[Document received: ${msg.document.filename}]`;

    const media = await downloadWhatsappMedia(msg.document.id);

    attachments.push({
      filename: msg.document.filename,
      mimeType: msg.document.mime_type,
      size: media.size,
      buffer: media.buffer
    });
  }

  return {
    customerEmail: msg.from + "@whatsapp",
    subject: "WhatsApp Message",
    message: text,
    attachments
  };
}
