export function parseWebform(payload) {
  return {
    customerEmail: payload.email,
    subject: payload.subject,
    message: payload.message,
    attachments: payload.attachments || []
  };
}
