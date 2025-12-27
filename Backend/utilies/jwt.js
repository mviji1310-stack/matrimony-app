import jwt from "jsonwebtoken";

// Create JWT token
export const generateToken = (userId) => {
   return jwt.sign({ id: userId}, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRES_TIME ,
  });
};

// Send token in response (with cookie if desired)
export const sendToken = (user, statusCode, res) => {
  const token = generateToken(user._id); // ✅ Correct

   
  // Optional: Set token in cookie (recommended for security in production)
  const options = {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRES_TIME * 24 * 60 * 60 * 1000 // 3 days
    ),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
  };

  res.status(statusCode)
  .cookie("token", token, options)
  .json({
    success: true,
    user,
    token
  });
};
