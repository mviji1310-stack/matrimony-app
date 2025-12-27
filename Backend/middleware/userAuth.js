import handleAsyncError from "../middleware/handleAsyncError.js";
import HandleError from "../utilies/handleError.js";
import User from '../models/userModel.js';
// import jwt from "../utils/jwt.js/"
// import { generateToken, sendToken } from '../utils/jwt.js';
import jwt from 'jsonwebtoken'; // For token verification

export const verifyUserAuth = handleAsyncError(async (req, res, next) => {
    const token = req.cookies.token; // ✅ get token from cookie directly
  
    if (!token) {
      return next(
        new HandleError("Authentication is missing! Please login to access resources", 401)
      );
    }
  
    try {
      const decodedData = jwt.verify(token, process.env.JWT_SECRET_KEY);
      req.user = await User.findById(decodedData.id);
      
      if (!req.user) {
        return next(new HandleError("User not found", 404));
      }
  
      next();
    } catch (error) {
      return next(new HandleError("Invalid or expired token", 401));
    }
  });
  

export const roleBasedAccess = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new HandleError(`Role - ${req.user.role} is not allowed to access the resource`, 403)
      );
    }
    next(); // ✅ move inside the if-else logic
  };
};

// user
// roleBasedAccess("admin")
