// import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
// import { useEffect, useState } from "react";
// import Swal from "sweetalert2";
// import { useNavigate } from "react-router-dom";
// import axios from "axios"; // <-- using normal axios
// import { useSelector } from "react-redux";
// import "./CheckoutForm.css";

// const CheckoutForm = ({ data }) => {
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const stripe = useStripe();
//   const elements = useElements();
//   const navigate = useNavigate();

//   const [clientSecret, setClientSecret] = useState("");
//   const [transitionId, setTransitionId] = useState("");

//   // ⬇️ Get user from Redux Toolkit
//   const { user } = useSelector((state) => state.userAuth);

//   const { biodataId, name, email, mobileNumber } = data;
//   const totalPrice = 500; // ₹500 or $5

//   // ⬇️ Create payment intent
//   useEffect(() => {
//     if (!totalPrice) return;

//     axios
//       .post("/create-payment-intent", { amount: totalPrice })
//       .then((res) => {
//         setClientSecret(res.data.clientSecret);
//       })
//       .catch((error) => console.error("Payment Intent Error:", error));
//   }, [totalPrice]);

//   // ⬇️ Handle Payment
//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setLoading(true);

//     if (!stripe || !elements) return;

//     const card = elements.getElement(CardElement);
//     if (!card) return;

//     // 1️⃣ Create payment method
//     const { error: paymentMethodError } = await stripe.createPaymentMethod({
//       type: "card",
//       card,
//     });

//     if (paymentMethodError) {
//       setError(paymentMethodError.message);
//       setLoading(false);
//       return;
//     }
//     setError("");

//     // 2️⃣ Confirm card payment
//     const { paymentIntent, error: confirmError } =
//       await stripe.confirmCardPayment(clientSecret, {
//         payment_method: {
//           card,
//           billing_details: {
//             email: user?.email || "anonymous",
//             name: user?.name || "anonymous",
//           },
//         },
//       });

//     if (confirmError) {
//       setError(confirmError.message);
//       setLoading(false);
//       return;
//     }

//     // 3️⃣ Payment success
//     if (paymentIntent.status === "succeeded") {
//       setTransitionId(paymentIntent.id);

//       const paymentData = {
//         name: data?.name,
//         email: user?.email,
//         mobileNumber: data?.mobileNumber,
//         transitionId: paymentIntent.id,
//         amount: totalPrice,
//         date: new Date(),
//         bioDataId: data?.biodataId,
//         status: "pending",
//       };

//       await axios.post("/payments", paymentData);

//       Swal.fire({
//         title: "Success",
//         text: "Payment Successful!",
//         icon: "success",
//       });

//       navigate("/dashboard/contact-request");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="checkout-form-container">
//       <form onSubmit={handleSubmit} className="checkout-form-container">
//         <h1 className="checkout-form-title">Pay ₹500 for Premium</h1>

//         <div className="form-control">
//           <label>Biodata ID</label>
//           <input type="text" value={biodataId} readOnly />
//         </div>

//         <div className="form-control">
//           <label>Your Email</label>
//           <input type="email" value={user?.email} readOnly />
//         </div>

//         <CardElement className="card-element" />

//         {error && <p className="checkout-error">{error}</p>}

//         <button
//           className="checkout-button"
//           type="submit"
//           disabled={!stripe || !clientSecret || loading}
//         >
//           {loading ? <span className="loader"></span> : "Pay"}
//         </button>
//       </form>

//       {transitionId && (
//         <p className="checkout-success">Transaction Id: {transitionId}</p>
//       )}
//     </div>
//   );
// };

// export default CheckoutForm;
