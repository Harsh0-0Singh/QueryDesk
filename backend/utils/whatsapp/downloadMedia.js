import axios from "axios";

export async function downloadWhatsappMedia(mediaId) {
  // 1. Get URL of media file
  const urlRes = await axios.get(
    `https://graph.facebook.com/v20.0/${mediaId}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`
      }
    }
  );

  const mediaUrl = urlRes.data.url;

  // 2. Download binary file
  const fileRes = await axios.get(mediaUrl, {
    responseType: "arraybuffer",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`
    }
  });

  return {
    buffer: Buffer.from(fileRes.data),
    mimeType: fileRes.headers["content-type"],
    size: Number(fileRes.headers["content-length"])
  };
}
