import User from "../models/userModel.js";

export const loginUser = async (req, res) => {
  try {
    const { email, mobile } = req.body;

    if (!email && !mobile) {
      return res.status(400).json({ message: "Email or Mobile required" });
    }

    let user = await User.findOne({ $or: [{ email }, { mobile }] });

    // create user if not exist
    if (!user) {
      user = await User.create({ email, mobile, isVerified: true });
    }

    // return user without JWT
    res.json({
      success: true,
      message: "Login Success",
      user,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
