import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminPayments } from "../../../Slices/paymentAdminSlice";

export default function AdminPayments() {
  const dispatch = useDispatch();
  const { payments, loading } = useSelector(
    (state) => state.adminPayment
  );

  useEffect(() => {
    dispatch(fetchAdminPayments());
  }, [dispatch]);

  if (loading) return <h3>Loading payments...</h3>;

  return (
    <div>
      <h2>Admin Payments</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>#</th>
            <th>Payment ID</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {payments.map((p, i) => (
            <tr key={p._id}>
              <td>{i + 1}</td>
              <td>{p.paymentId}</td>
              <td>₹{p.amount / 100}</td>
              <td>{new Date(p.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
