import jwt from "jsonwebtoken";
import AppError from "../../shared/errors/AppError.js";
import { createUser, findUserByEmail } from "../users/users.respository.js";
import config from "../../config/index.js";
import bcrypt from "bcrypt";

export const signupService = async (email, password) => {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new AppError("User Already exists", 400);
  }

  const passwordHash = bcrypt.hash(password, 10);

  const user = await createUser(email, passwordHash);

  return user;
};

export const loginService = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("Invalidate user creds", 404);
  }

  const isPasswordValid = bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw new AppError("Invalid credentials", 401);
  }

  const accessToken = jwt.sign(
    {
      userId: user.id,
      email: user.email,
    },
    config.jwt.accessSecret,
    {
      expiresIn: "15m",
    },
  );

  return {
    accessToken,
  };
};

