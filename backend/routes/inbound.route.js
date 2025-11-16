import express from "express";
import { inboundController } from "../controllers/inbound.controller.js";

const router = express.Router();

router.post("/", inboundController);

export default router;
