import { Router } from "express";
import { userProfile } from "./users.controller.js";
import authMiddleware from "../../shared/middlewares/auth.middleware.js";

const router = Router();


router.get("/profile", authMiddleware, userProfile);

export default router;