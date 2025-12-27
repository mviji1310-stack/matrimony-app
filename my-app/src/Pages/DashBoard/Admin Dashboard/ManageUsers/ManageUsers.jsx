import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { FaSearch, FaTrashAlt, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import axios from "axios"; // plain axios
import "../ManageUsers/ManageUsers.css";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("/users"); // replace with your API
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleMakeAdmin = async (user) => {
    try {
      const res = await axios.patch(`/users/admin/${user._id}`);
      if (res.data.modifiedCount > 0) {
        fetchUsers();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `${user.name} is an Admin Now!`,
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleMakePremium = async (user) => {
    try {
      const res = await axios.patch(`/users/premium/${user._id}`);
      if (res.data.modifiedCount > 0) {
        fetchUsers();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: `${user.name} is a Premium User Now!`,
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.error(error);
    }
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
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axios.delete(`/users/${user._id}`);
          if (res.data.deletedCount > 0) {
            fetchUsers();
            Swal.fire({
              title: "Deleted!",
              text: "User has been deleted.",
              icon: "success",
            });
          }
        } catch (error) {
          console.error(error);
        }
      }
    });
  };

  if (loading) {
    return <div className="manage-users-container">Loading...</div>;
  }

  return (
    <>
      <Helmet>
        <title>Metro || Manage Users</title>
      </Helmet>
      <div className="manage-users-container">
        <h2>Manage Users</h2>
        <p className="total-users">Total users: {users.length}</p>

        {/* Search */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by name..."
            className="search-input"
            value={searchTerm}
            onChange={handleSearch}
          />
          <FaSearch className="search-icon" />
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="users-table">
            <thead>
              <tr>
                <th>#</th>
                <th>User Name</th>
                <th>User Email</th>
                <th>Role</th>
                <th>Make Premium</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {users
                .filter((user) =>
                  user.name?.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td className="text-center">
                      {user.role === "admin" ? (
                        <span className="admin-text">Admin</span>
                      ) : (
                        <button
                          className="make-admin-btn"
                          onClick={() => handleMakeAdmin(user)}
                        >
                          <FaUsers />
                        </button>
                      )}
                    </td>
                    <td className="text-center">
                      {user.status === "premium" ? (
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
                        onClick={() => handleDeleteUser(user)}
                        className="delete-btn"
                      >
                        <FaTrashAlt className="delete-icon" />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ManageUsers;
