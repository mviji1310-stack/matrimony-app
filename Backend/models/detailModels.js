import mongoose from "mongoose";

const detailSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter person's name"],
      trim: true,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: [true, "Please select gender"],
    },
    age: {
      type: Number,
      required: [true, "Please enter age"],
      min: [18, "Age must be at least 18"],
    },
    dateOfBirth: {
      type: Date,
      required: [true, "Please enter date of birth"],
    },
    email: {
      type: String,
      required: [true, "Please enter email address"],
      unique: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },
    phone: {
      type: String,
      required: [true, "Please enter mobile number"],
      match: [/^[0-9]{10}$/, "Please enter valid 10-digit phone number"],
    },
    religion: {
      type: String,
      required: [true, "Please select religion"],
    },
    caste: {
      type: String,
      required: [true, "Please enter caste"],
    },
    education: {
      type: String,
      required: [true, "Please enter education details"],
    },
    occupation: {
      type: String,
      required: [true, "Please enter occupation"],
    },
    income: {
      type: String,
      required: [true, "Please enter annual income"],
    },
    address: {
      type: String,
      required: [true, "Please enter address"],
    },
    birthPlace: {
      type: String,
    },
    height: {
      type: String,
      required: [true, "Please enter height (e.g. 5ft 6in)"],
    },
    maritalStatus: {
      type: String,
      enum: ["Never Married", "Divorced", "Widowed", "Separated"],
      required: [true, "Please select marital status"],
    },
    fatherName: {
      type: String,
    },
    motherName: {
      type: String,
    },
    familyDetails: {
      type: String,
    },
    profileImage: [
      {
        public_id: {
          type: String,
          required: true,
        },
        url: {
          type: String,
          required: true,
        },
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);


export default mongoose.model("Profile", detailSchema)
