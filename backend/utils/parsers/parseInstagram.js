function parseInstagram(payload) {
  return {
    customerEmail: null,
    subject: "Instagram DM",
    message: payload.message.text,
    attachments: []
  };
}
