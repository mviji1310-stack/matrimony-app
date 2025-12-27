// server/controllers/paymentController.js
import Razorpay from "razorpay";
import crypto from "crypto";
import Payment from "../models/Payment.js";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export const createOrder = async (req, res) => {
  try {
    const { amount, profileId } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ message: "Invalid amount" });

    const amountInPaise = Math.round(amount * 100); // Razorpay expects paise
    const options = {
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      payment_capture: 1
    };

    const order = await razorpay.orders.create(options);

    const payment = await Payment.create({
      profileId,
      provider: "razorpay",
      amount,
      razorpayOrderId: order.id,
      status: "created",
      meta: { order }
    });

    return res.json({ success: true, order, payment });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// verify signature and save payment result
export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;

    // compute expected signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    const isValid = expectedSignature === razorpay_signature;

    // find db record by orderId or fallback to provided paymentId
    const paymentRecord = await Payment.findOne({ razorpayOrderId: razorpay_order_id }) || await Payment.findById(paymentId);

    if (!paymentRecord) {
      return res.status(404).json({ success: false, message: "Payment record not found" });
    }

    paymentRecord.razorpayPaymentId = razorpay_payment_id;
    paymentRecord.razorpaySignature = razorpay_signature;
    paymentRecord.status = isValid ? "verified" : "failed";
    await paymentRecord.save();

    return res.json({ success: isValid, verified: isValid, payment: paymentRecord });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// phonepe / upi save (client will call after UPI flow if needed)
export const saveUPITransaction = async (req, res) => {
  try {
    const { profileId, amount, provider = "upi_phonepe", transactionId, status="pending" } = req.body;
    const payment = await Payment.create({ profileId, amount, provider, transactionId, status });
    return res.json({ success: true, payment });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// admin: list all payments (add auth in real app)
export const listPayments = async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 }).limit(500);
    res.json({ success: true, payments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
