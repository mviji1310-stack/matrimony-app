import React, { useState } from "react";
import logo from "../../../assets/logo.png";
import userIcon from "../../../assets/user.png";
import { NavLink } from "react-router-dom";
// import { toast } from "react-toastify";
import Swal from "sweetalert2";
import DataTheme from "./DataTheme";
import "../Navbar/CustomNavbar.css";

const CustomNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Dummy user state (optional, if you want logged-in features)
  const [user, setUser] = useState(null); // set to object to simulate logged in

  const handleLogOut = () => {
    // Since we removed AuthContext, just simulate logout
    setUser(null);
    Swal.fire({
      title: "Successfully Logged Out!",
      icon: "success",
      draggable: true,
    });
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <img src={logo} alt="Logo" className="navbar-logo" />
          <span className="navbar-title">
            M<span className="navbar-highlight">etr</span>O
          </span>
        </div>

        <div className="navbar-actions">
          <DataTheme />
          <div className="dropdown">
            <img
              src={user?.photoURL || userIcon}
              alt="User"
              className="avatar"
              onClick={() => setIsOpen(!isOpen)}
            />
            {isOpen && (
              <div className="dropdown-menu">
                <div className="dropdown-header">
                  {user ? (
                    <>
                      <span>{user?.displayName}</span>
                      <span>{user?.email}</span>
                    </>
                  ) : (
                    <span className="guest">Guest</span>
                  )}
                </div>
                <div className="dropdown-divider"></div>
                {user ? (
                  <button className="dropdown-item" onClick={handleLogOut}>
                    Log Out
                  </button>
                ) : (
                  <NavLink className="dropdown-item" to="/login">
                    Login
                  </NavLink>
                )}
              </div>
            )}
          </div>

          <button
            className="navbar-toggle"
            onClick={() => setIsOpen(!isOpen)}
          >
            &#9776;
          </button> 
        </div>

       <div className={`navbar-links ${isOpen ? "open" : ""}`}>

  <NavLink 
    to="/home" 
    className={({ isActive }) => (isActive ? "active" : "")}
  >
    Home
  </NavLink>

  <NavLink 
    to="/home/biodata" 
    className={({ isActive }) => (isActive ? "active" : "")}
  >
    Bio-Data
  </NavLink>

  <NavLink 
    to="/home/aboutUs" 
    className={({ isActive }) => (isActive ? "active" : "")}
  >
    About Us
  </NavLink>

  <NavLink 
    to="/home/contactUs" 
    className={({ isActive }) => (isActive ? "active" : "")}
  >
    Contact Us
  </NavLink>

  {user && (
    <NavLink 
      to="/dashboard" 
      className={({ isActive }) => (isActive ? "active" : "")}
    >
      Dashboard
    </NavLink>
  )}

</div>


      </div>
    </nav>
  );
};

export default CustomNavbar;
