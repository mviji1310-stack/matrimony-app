import express from "express";
import Payment from "../models/paymentModels.js";

const router = express.Router();

// CREATE PAYMENT
router.post("/payment", async (req, res) => {
  try {
    const payment = await Payment.create(req.body);
    res.status(201).json({ success: true, payment });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET ALL PAYMENTS
router.get("/payment", async (req, res) => {
  try {
    const payments = await Payment.find();
    res.json({ success: true, payments });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
