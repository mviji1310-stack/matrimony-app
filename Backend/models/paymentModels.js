// server/models/Payment.js
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  profileId: { type: String, required: false }, // which profile the user paid for
  provider: { type: String, enum: ["razorpay","upi_phonepe","upi_qr"], default: "razorpay" },
  amount: { type: Number, required: true }, // in rupees (e.g. 499)
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  razorpaySignature: { type: String },
  transactionId: { type: String }, // fallback / phonepe txn id if available
  status: { type: String, enum: ["created","pending","paid","failed","verified"], default: "created" },
  meta: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Payment", paymentSchema);
