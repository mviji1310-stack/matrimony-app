import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { createOrder, verifyPayment } from "../../../Slices/paymentSlice";

export default function Payment() {
  const dispatch = useDispatch();
  const { orderData, loading, success } = useSelector(
    (state) => state.payment
  );

  // Load Razorpay SDK
  const loadRazorpay = () =>
    new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handlePayment = async () => {
    // Create order
    const res = await dispatch(
      createOrder({
        amount: 999,
        profileId: "PROFILE_001",
      })
    );

    if (!res.payload?.success) {
      alert("Order creation failed");
      return;
    }

    // Load Razorpay SDK
    const loaded = await loadRazorpay();
    if (!loaded) {
      alert("Razorpay SDK failed to load");
      return;
    }

    const { order, payment } = res.payload;

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: "INR",
      name: "Matrimony Premium",
      description: "Unlock full profile",
      order_id: order.id,
      handler: function (response) {
        dispatch(
          verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            paymentId: payment._id,
          })
        );
      },
      theme: { color: "#e91e63" },
    };

    new window.Razorpay(options).open();
  };

  return (
    <div style={{ width: 320, margin: "60px auto", textAlign: "center" }}>
      <h2>Matrimony Premium</h2>
      <p>View contact & full profile</p>
      <h3>₹999</h3>

      <button onClick={handlePayment} disabled={loading}>
        {loading ? "Processing..." : "Pay Now"}
      </button>

      {success && (
        <p style={{ color: "green", marginTop: 10 }}>
          ✅ Payment Verified Successfully
        </p>
      )}
    </div>
  );
}
