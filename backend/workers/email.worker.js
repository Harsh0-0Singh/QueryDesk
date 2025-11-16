import dotenv from "dotenv";
dotenv.config();
import { ImapFlow } from "imapflow";
import axios from "axios";
import { simpleParser } from "mailparser";
import { uploadBufferToCloudinary } from "../utils/cloudinary.js";  // <-- ADD THIS

const client = new ImapFlow({
  host: process.env.IMAP_HOST,
  port: 993,
  secure: true,
  auth: {
    user: process.env.IMAP_USER,
    pass: process.env.IMAP_PASS,
  },
});

async function startWorker() {
  console.log("Connecting IMAP...");
  await client.connect();
  console.log("IMAP Connected!");

  const lock = await client.getMailboxLock("INBOX");

 client.on("exists", async () => {
  try {
    const seq = client.mailbox.exists;

    const message = await client.fetchOne(seq, {
      envelope: true,
      source: true,
    });

    const parsed = await simpleParser(message.source, {
      skipHtmlToText: true,
      skipImageLinks: true
    });

    const uploadedAttachments = [];

    if (parsed.attachments && parsed.attachments.length > 0) {
      for (const a of parsed.attachments) {
        const uploaded = await uploadBufferToCloudinary(
          a.content,
          a.filename,
          a.contentType
        );

        uploadedAttachments.push({
          filename: a.filename,
          mimeType: a.contentType,
          size: a.size,
          url: uploaded.secure_url
        });
      }
    }

    const finalBody =
      parsed.text || parsed.html || "(no content)";

    const emailPayload = {
      source: "email",
      payload: {
        from: message.envelope.from[0].address,
        subject: message.envelope.subject,
        text: finalBody.trim(),
        attachments: uploadedAttachments
      },
    };

    console.log("Parsed Email:", emailPayload);

    await axios.post(process.env.INBOUND_ENDPOINT, emailPayload);

  } catch (e) {
    console.error("Full error:", e);
    console.error("Error parsing incoming email:", e.message);
  }
});


  lock.release();

  await client.idle();
}

startWorker().catch((err) => {
  console.error("IMAP Worker Error:", err);
});
