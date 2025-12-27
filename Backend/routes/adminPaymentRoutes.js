import express from "express";
import Payment from "../models/paymentModels.js";

const router = express.Router();

// ✅ ADMIN – GET ALL PAYMENTS (WITH SORT)
router.get("/payments", async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ✅ ADMIN – GET SINGLE PAYMENT
router.get("/payments/:id", async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment not found" });
    }
    res.json({ success: true, payment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
