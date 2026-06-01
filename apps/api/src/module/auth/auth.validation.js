import { z } from "zod";

export const signupSchema = z.object({
    email: z.email(),
    password: z.string().min(6, "Password must be at least 6 characcters")
})

export const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
});