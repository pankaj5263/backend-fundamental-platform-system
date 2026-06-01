import { Router } from "express";
import { login, signup } from "./auth.controller.js";
import { loginSchema, signupSchema } from "./auth.validation.js";
import validate from "../../shared/middlewares/validate.js";

const router = Router();

router.post(
  "/signup",
  validate(signupSchema),
  signup
);

router.post("/login", validate(loginSchema), login)

export default router;