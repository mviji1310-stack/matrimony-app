import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import CustomNavbar from '../Components/Shared/Navbar/CustomNavbar';
import CustomFooter from '../Components/Shared/Footer/CustomFooter';
import { ToastContainer } from 'react-toastify';
import './MainLayout.css';

const MainLayout = () => {
  const location = useLocation();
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

  const noFooter = location.pathname.includes('login') || location.pathname.includes('register');

  return (
    <div className={`main-layout ${darkMode ? 'dark' : ''}`}>
      <ToastContainer />
      <CustomNavbar />
      <div className="main-layout-content">
        <Outlet />
      </div>
      {!noFooter && <CustomFooter />}
    </div>
  );
};

export default MainLayout;
