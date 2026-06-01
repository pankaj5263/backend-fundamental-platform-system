import AppError from "../../shared/errors/AppError.js";
import { findUserByEmail } from "./users.respository.js";

export const userProfileService = async (email) => {
    const userDetails = await findUserByEmail(email);
    if(!userDetails){
      return new AppError("User does not exist",   404);
    }
    return userDetails;
}