import express from "express";
import { signup, login, me, logout } from "../controllers/auth.controller.js";
import isAuthenticated from "../middlewares/auth.js"
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/logout",logout);
router.get("/me",isAuthenticated , me);


export default router;
