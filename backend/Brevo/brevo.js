import nodemailer from "nodemailer";
import { BrevoClient } from "@getbrevo/brevo";
import dotenv from "dotenv";

dotenv.config();

export const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.BREVO_SMTP_USER,
    pass: process.env.BREVO_SMTP_PASS,
  },
});

export const brevoClient = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY,
});

export const sender = {
  email: "darkshadow1722003@gmail.com",
  name: "MERN Auth Project",
};
