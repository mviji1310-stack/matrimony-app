import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { FaTrashAlt } from "react-icons/fa";
import Swal from "sweetalert2";
import "../../../../Pages/DashBoard/Admin Dashboard/ApproveContact/ApporveContact.css";

import { useDispatch, useSelector } from "react-redux";
import {
  fetchPayments,
  deletePayment,
  approvePayment,
} from "../../../../Slices/paymentAdminSlice";

const ApproveContact = () => {
  const dispatch = useDispatch();

  const { paymentData, loading, error } = useSelector(
    (state) => state.adminPayments
  );

  // Load payments on page load
  useEffect(() => {
    dispatch(fetchPayments());
  }, [dispatch]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deletePayment(id));
        Swal.fire("Deleted!", "Payment has been deleted.", "success");
      }
    });
  };

  const handleApprove = (id) => {
    dispatch(approvePayment(id));
    Swal.fire("Success!", "Payment approved.", "success");
  };

  return (
    <>
      <Helmet>
        <title>Admin || Payment Data</title>
      </Helmet>

      <div className="approve-contact-container">
        <h2>Payment Data of Users</h2>

        <div className="overflow-x-auto">
          <table className="payment-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="table-message">
                    Loading...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="6" className="table-message">
                    {error}
                  </td>
                </tr>
              ) : paymentData.length === 0 ? (
                <tr>
                  <td colSpan="6" className="table-message">
                    No payment records found
                  </td>
                </tr>
              ) : (
                paymentData.map((payment, index) => (
                  <tr key={payment._id}>
                    <td>{index + 1}</td>
                    <td>{payment.name}</td>
                    <td>{payment.email}</td>
                    <td>{payment.amount}</td>

                    <td>
                      <button
                        onClick={() => handleApprove(payment._id)}
                        disabled={payment.status === "Approved"}
                        className={`payment-status-button ${
                          payment.status === "Approved"
                            ? "payment-status-approved"
                            : "payment-status-pending"
                        }`}
                      >
                        {payment.status === "Approved"
                          ? "Approved"
                          : "Approve"}
                      </button>
                    </td>

                    <td className="text-center">
                      <FaTrashAlt
                        className="delete-icon"
                        onClick={() => handleDelete(payment._id)}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ApproveContact;
