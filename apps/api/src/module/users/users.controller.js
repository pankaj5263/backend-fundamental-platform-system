import { STATUS_CODES } from "../../shared/utils/enums.js";
import { userProfileService } from "./users.services.js"

export const userProfile = async (req, res) => {
   const user = req.user;
   const {email} = user;
   const userDetails = await userProfileService(email);
   return res.status(STATUS_CODES.STATUS_201).json({
    success: true,
    data: userDetails
   });
}

