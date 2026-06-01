import { success } from "zod";
import { STATUS_CODES } from "../../shared/utils/enums.js";
import { loginService, signupService } from "./auth.service.js";

export const signup = async (req, res) => {
  const { email, password } = req?.body;
  const result = await signupService(email, password);
  res.status(STATUS_CODES.STATUS_201).json({
    success: true,
    data: result,
  });
};

export const login = async (req, res) => {
  const {email, password} = req?.body;
  const result = await loginService(email, password);
  res.status(STATUS_CODES.STATUS_201).json({
    success:true,
    data: result
  })
}