import jwt from "jsonwebtoken";
import AppError from "../errors/AppError.js";
import config from "../../config/index.js";

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    next(new AppError("Access token is required", 401));
  }
  const token = authHeader.split(" ")[1];

  if (!token) {
    next(new AppError("Invalid token format", 401));
  }

  try {
    const decoded = jwt.verify(token, config.jwt.accessSecret);
    req.user = decoded;
    next();
  } catch (error) {
    return next(new AppError("Invalid or expired token", 401));
  }
};

export default authMiddleware;
