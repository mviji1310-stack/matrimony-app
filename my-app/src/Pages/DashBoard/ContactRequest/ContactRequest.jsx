import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import axios from "axios";
import Swal from "sweetalert2";
import "../../../Pages/DashBoard/ContactRequest/ContactRequest.css";

const ContactRequest = ({ user }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch contact requests
  const fetchContacts = async () => {
    try {
      const res = await axios.get(`/contact/${user.email}`);
      setContacts(Array.isArray(res.data) ? res.data : [res.data]);
    } catch (err) {
      console.error("Error fetching contacts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email) {
      fetchContacts();
    }
  }, [user.email]);

  // Delete contact request
  const handleDelete = async (_id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await axios.delete(`/contact/${_id}`);
        if (res.data.deletedCount > 0) {
          setContacts((prev) => prev.filter((c) => c._id !== _id));
          Swal.fire(
            "Deleted!",
            "Your contact request has been deleted.",
            "success"
          );
        }
      } catch (err) {
        Swal.fire("Error!", "Failed to delete contact request.", "error");
      }
    }
  };

  // Toggle status between Pending and Approved
  const handleStatusChange = async (_id, currentStatus) => {
    const newStatus = currentStatus === "Pending" ? "Approved" : "Pending";
    try {
      await axios.patch(`/contact/${_id}`, { status: newStatus });
      setContacts((prev) =>
        prev.map((c) =>
          c._id === _id ? { ...c, status: newStatus } : c
        )
      );
      Swal.fire("Status Updated!", "The status has been updated.", "success");
    } catch (err) {
      Swal.fire("Error!", "Failed to update status.", "error");
    }
  };

  if (loading) {
    return <p className="empty-row">Loading contact requests...</p>;
  }

  return (
    <>
      <Helmet>
        <title>Metro || My Contact Request</title>
      </Helmet>

      <div className="contact-container">
        <h2>My Contact Request</h2>

        <div className="overflow-x-auto">
          <table className="contact-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Biodata ID</th>
                <th>Status</th>
                <th>Mobile</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {contacts.length > 0 ? (
                contacts.map((contact) => (
                  <tr key={contact._id}>
                    <td>{contact.name || "N/A"}</td>
                    <td>{contact.bioDataId || "N/A"}</td>
                    <td>
                      <button
                        className={`status-btn ${
                          contact.status === "Approved"
                            ? "status-approved"
                            : "status-pending"
                        }`}
                        onClick={() =>
                          handleStatusChange(contact._id, contact.status)
                        }
                      >
                        {contact.status || "Pending"}
                      </button>
                    </td>
                    <td>
                      {contact.status === "Approved"
                        ? contact.mobileNumber
                        : "Pending Approval"}
                    </td>
                    <td>{contact.email || "N/A"}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(contact._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-row">
                    No contact requests yet!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ContactRequest;
