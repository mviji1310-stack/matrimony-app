import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../Slices/loginSlice";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.user ?? {});

  // Pre-fill admin credentials
  const adminLogin = () => {
    setEmail("admin@example.com");
    setMobile("9876543210");
  };

  const handleLogin = async () => {
    if (!email.trim()) return alert("Enter email");
    if (!/^[6-9]\d{9}$/.test(mobile)) return alert("Enter valid 10-digit mobile number");

    const result = await dispatch(loginUser({ email, mobile }));

    if (result.meta.requestStatus === "fulfilled") {
      const role = result.payload.role; // get role from backend
      if (role === "admin") navigate("/dashboard/adminDashboard");
      else navigate("/home");
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Matrimony Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="login-input"
      />

      <input
        type="tel"
        placeholder="Enter Mobile Number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
        className="login-input"
        maxLength={10}
      />

      <button
        onClick={handleLogin}
        className="login-btn"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <button onClick={adminLogin} className="admin-btn">
        Admin Login
      </button>
    </div>
  );
}
