import React from "react";
import { Card } from "flowbite-react";
import Lottie from "lottie-react";
import dashBoardLottie from "../../../assets/lottie/DashBoard2.json";
import { PieChart, Pie, Cell, Tooltip as PieTooltip, Legend } from "recharts";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip as LineTooltip,
  ResponsiveContainer,
} from "recharts";
import DashImg from "../../../assets/Cover/dashboard1.jpg";
import {
  CurrencyDollarIcon,
  TrophyIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/solid";

import './DashBoardHome.css';

const data = [
  { name: "Jan", value: 400 },
  { name: "Feb", value: 300 },
  { name: "Mar", value: 500 },
  { name: "Apr", value: 700 },
];

const pieData = [
  { name: "New Matches", value: 400 },
  { name: "Messages", value: 300 },
  { name: "Profile Views", value: 300 },
  { name: "Premium Users", value: 200 },
];

const COLORS = ["#4F46E5", "#9333EA", "#F59E0B", "#EF4444"];

const DashBoardHome = () => {
  const username = "Black"; // Default username

  return (
    <div className="dashboard-container">
      {/* Header Section */}
      <div className="dashboard-header-section">
        <img
          src={DashImg}
          alt="Dashboard"
          className="dashboard-header-img"
        />
        <div className="dashboard-header-overlay">
          <h2 className="dashboard-header-title">Welcome to Your Dashboard</h2>
          <p className="dashboard-header-subtitle">
            Manage your profile, preferences, and more!
          </p>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="dashboard-main-content">
        <div className="dashboard-intro text-center">
          <h2 className="dashboard-intro-title">Track Your Activity & Engagement</h2>
          <p className="dashboard-intro-subtitle">
            Insights into your matches, messages, and more.
          </p>
          <div className="dashboard-welcome mt-2">
            <span>Hi, Welcome </span>
            <strong>{username}</strong>
          </div>
        </div>

        {/* Cards Section */}
        <div className="dashboard-cards-grid">
          <Card className="dashboard-card premium-card">
            <div className="dashboard-card-icon">
              <CurrencyDollarIcon className="icon" />
            </div>
            <h3 className="dashboard-card-title">$76.00</h3>
            <p className="dashboard-card-subtitle">Premium Membership</p>
          </Card>

          <Card className="dashboard-card matches-card">
            <div className="dashboard-card-icon">
              <TrophyIcon className="icon" />
            </div>
            <h3 className="dashboard-card-title">245 Matches</h3>
            <p className="dashboard-card-subtitle">Recent Matches</p>
          </Card>

          <Card className="dashboard-card messages-card">
            <div className="dashboard-card-icon">
              <ChatBubbleLeftRightIcon className="icon" />
            </div>
            <h3 className="dashboard-card-title">53 New Messages</h3>
            <p className="dashboard-card-subtitle">Message Center</p>
            <button className="dashboard-card-btn">Check Messages</button>
          </Card>
        </div>

        {/* Pie Chart Section */}
        <div className="dashboard-charts-section">
          <PieChart width={350} height={350}>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <PieTooltip />
            <Legend verticalAlign="top" height={36} />
          </PieChart>
          <div className="dashboard-lottie">
            <Lottie animationData={dashBoardLottie} />
          </div>
        </div>

        {/* Line Chart Section */}
        <div className="dashboard-linechart-section">
          <h3 className="linechart-title">Monthly Engagement Progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="name" stroke="#fff" />
              <YAxis stroke="#fff" />
              <LineTooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#fff"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashBoardHome;
