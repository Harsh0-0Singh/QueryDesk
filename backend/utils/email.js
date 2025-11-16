import nodemailer from "nodemailer";

export const mailer = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.AGENT_EMAIL,
    pass: process.env.AGENT_EMAIL_PASSWORD
  }
});
