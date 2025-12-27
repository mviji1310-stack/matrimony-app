import mongoose from "mongoose";
import validator from "validator";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      validate: {
        validator: (value) =>
          !value || validator.isEmail(value), // allow null or valid email
        message: "Please enter a valid email",
      },
    },

    mobile: {
      type: String,
      validate: {
        validator: (value) =>
          !value || /^[0-9]{10}$/.test(value), // allow null or valid mobile
        message: "Please enter a valid 10-digit mobile number",
      },
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Must provide either email or mobile
userSchema.pre("validate", function (next) {
  if (!this.email && !this.mobile) {
    next(new Error("Please provide either email or mobile number"));
  } else {
    next();
  }
});

const User = mongoose.model("User", userSchema);
export default User;
