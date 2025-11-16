import express from "express";
import cors from "cors";
import morgan from "morgan";
import inboundRoute from "./routes/inbound.route.js";
import whatsappRoutes from "./routes/whatsapp.route.js";
import authRoutes from "./routes/auth.route.js";
import ticketRoutes from "./routes/ticket.route.js"
import messageRoutes from "./routes/message.route.js";
import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// app.use("/api/auth", authRoutes);
// app.use("/api/tickets", ticketRoutes);


app.use("/api/auth", authRoutes);
app.use("/api/inbound",inboundRoute);
app.use("/api/whatsapp", whatsappRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/messages", messageRoutes);


mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("DB connected");
  app.listen(5000, () => console.log("Server running on 5000"));
});