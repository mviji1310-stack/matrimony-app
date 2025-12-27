import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import DashBoard from '../Pages/DashBoard/DashBoard/DashBoard';
import { ToastContainer } from 'react-toastify';
import './DashBoardLayout.css';

const DashBoardLayout = () => {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`dashboard-layout ${darkMode ? 'dark' : ''}`}>
      <ToastContainer />
      <DashBoard />
      <Outlet />
    </div>
  );
};

export default DashBoardLayout;
