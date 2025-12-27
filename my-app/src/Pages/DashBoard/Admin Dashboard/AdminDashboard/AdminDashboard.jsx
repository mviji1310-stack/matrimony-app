import React, { useEffect, useState } from "react";
import { Card } from "flowbite-react";
import { FaUsers, FaMale, FaFemale, FaStar, FaMoneyBillWave } from "react-icons/fa";
import axios from "axios"; // plain axios

import "../AdminDashboard/AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("/admin-stats"); // your API endpoint
        setStats(res.data);
      } catch (error) {
        console.error("Error fetching admin stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const data = {
    totalBiodata: stats?.biodatas ?? 0,
    maleBiodata: stats?.maleCount ?? 0,
    femaleBiodata: stats?.femaleCount ?? 0,
    premiumBiodata: stats?.premiumPay ?? 0,
    totalRevenue: stats?.revenue ?? 0,
  };

  const titles = [
    "Total Biodata",
    "Male Biodata",
    "Female Biodata",
    "Premium Biodata",
    "Total Revenue",
  ];

  const icons = [FaUsers, FaMale, FaFemale, FaStar, FaMoneyBillWave];
  const cardColors = ["#4f46e5", "#06b6d4", "#facc15", "#ef4444", "#10b981"];

  const circleData = [
    { label: "Male", value: data.maleBiodata },
    { label: "Female", value: data.femaleBiodata },
    { label: "Premium", value: data.premiumBiodata },
  ];

  const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (loading) {
    return <div className="admin-dashboard">Loading...</div>;
  }

  return (
    <div className={`admin-dashboard ${isDarkMode ? "dark" : ""}`}>
      <h2>Admin Dashboard</h2>

      <div className="welcome-text">Hi, Welcome Admin</div>

      {/* Cards */}
      <div className="admin-cards">
        {titles.map((title, index) => {
          const Icon = icons[index];
          const value =
            title === "Total Revenue" ? `₹${data.totalRevenue}` : [
              data.totalBiodata,
              data.maleBiodata,
              data.femaleBiodata,
              data.premiumBiodata,
            ][index];

          return (
            <Card key={index} className={`admin-card ${isDarkMode ? "dark" : ""}`}>
              <div className="card-icon" style={{ backgroundColor: cardColors[index] }}>
                <Icon />
              </div>
              <div className="card-content">
                <h3>{title}</h3>
                <p>{value}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Simple Chart Boxes */}
      <div className="custom-chart">
        {circleData.map((item, i) => (
          <div key={i} className="chart-box">
            <div className="circle">
              <span>{item.value}</span>
            </div>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
