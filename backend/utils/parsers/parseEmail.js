export function parseEmail(payload) {
  return {
    customerEmail: payload.from,
    subject: payload.subject || "Email Query",
    message: payload.text || payload.html || "",
    attachments: payload.attachments || []
  };
}
