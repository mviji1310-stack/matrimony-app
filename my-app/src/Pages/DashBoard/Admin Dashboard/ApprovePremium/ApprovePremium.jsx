import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { FaTrashAlt } from "react-icons/fa";
// import useAxiosSecure from "../../../../hooks/UseAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import "../ApprovePremium/ApprovePremium.css";

const ApprovePremium = () => {
  const [premiumUsers, setPremiumUsers] = useState([]);
  // const axiosSecure = useAxiosSecure();

  const { data: users = [], refetch } = useQuery({
    queryKey: ["premiumRequest"],
    queryFn: async () => {
      const res = await axiosSecure.get("/premiumRequest");
      return res.data;
    },
    onError: (err) => {
      console.error("Error fetching premium requests:", err);
    },
  });

  const handleMakePremium = (user) => {
    setPremiumUsers([...premiumUsers, user._id]);

    axiosSecure
      .patch(`/premiumRequest/${user._id}`, { status: "premium" })
      .then((res) => {
        if (res.data.modifiedCount > 0) {
          refetch();
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: `${user.name} is now a Premium User!`,
            showConfirmButton: false,
            timer: 1500,
          });
        }
      })
      .catch(() => {
        Swal.fire({
          position: "top-end",
          icon: "error",
          title: "Something went wrong!",
          showConfirmButton: false,
          timer: 1500,
        });
      });
  };

  const handleDeleteUser = (user) => {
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
        axiosSecure
          .delete(`/premium/${user._id}`)
          .then((res) => {
            if (res.data.deletedCount > 0) {
              refetch();
              Swal.fire({
                title: "Deleted!",
                text: "The request has been deleted.",
                icon: "success",
              });
            }
          })
          .catch(() => {
            Swal.fire({
              position: "top-end",
              icon: "error",
              title: "Failed to delete the user!",
              showConfirmButton: false,
              timer: 1500,
            });
          });
      }
    });
  };

  return (
    <>
      <Helmet>
        <title>Metro || Approved Premium Users</title>
      </Helmet>

      <div className="approve-premium-container">
        <h2>Approved Premium Users</h2>

        <div className="overflow-x-auto">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Biodata Id</th>
                <th>Make Premium</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="5" className="table-message">
                    No data available
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.biodataId}</td>
                    <td className="text-center">
                      {user.status === "premium" ||
                      premiumUsers.includes(user._id) ? (
                        <span className="premium-text">Premium User</span>
                      ) : (
                        <button
                          className="make-premium-btn"
                          onClick={() => handleMakePremium(user)}
                        >
                          Make Premium
                        </button>
                      )}
                    </td>
                    <td className="text-center">
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteUser(user)}
                      >
                        <FaTrashAlt className="delete-icon" />
                      </button>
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

export default ApprovePremium;
