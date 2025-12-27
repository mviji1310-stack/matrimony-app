import React from "react";
import { Button, Drawer, Sidebar, TextInput } from "flowbite-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  HiChartPie,
  HiClipboardList,
  HiHeart,
  HiHome,
  HiInformationCircle,
  HiLogout,
  HiMenu,
  HiPencil,
  HiSearch,
  HiUsers,
} from "react-icons/hi";
import { Helmet } from "react-helmet-async";
import { FaCrown } from "react-icons/fa";
import { TiContacts } from "react-icons/ti";
import { MdAddCall, MdDashboardCustomize } from "react-icons/md";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import "../../../Pages/DashBoard/DashBoard/DashBoard.css";


const DashBoard = () => {
  const [isOpen, setIsOpen] = useState(true);
  const handleClose = () => setIsOpen(false);

  const navigate = useNavigate();
  const { logOut } = useAuth();

  const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire({
          title: "Successfully Logged Out!",
          icon: "success",
          draggable: true,
        });
        navigate("/");
      })
      .catch((error) => {
        toast.error(error.message, error);
      });
  };

  const [isAdmin] = useAdmin();

  return (
    <>
      <Helmet>
        <title>Metro || DashBoard </title>
      </Helmet>

      <div className="dashboard-header">
        <Button
          onClick={() => setIsOpen(true)}
          className="dashboard-menu-button"
        >
          <HiMenu className="dashboard-menu-icon" />
        </Button>
        <h1 className="dashboard-title">Dashboard</h1>
      </div>

      <Drawer
        open={isOpen}
        onClose={handleClose}
        className="dashboard-drawer"
      >
        <Drawer.Header title="DASHBOARD" className="drawer-title" />
        <Drawer.Items>
          <Sidebar
            aria-label="Sidebar"
            className="dashboard-sidebar"
          >
            <div className="sidebar-content">
              <form className="sidebar-search">
                <TextInput
                  icon={HiSearch}
                  type="search"
                  placeholder="Search"
                  required
                  className="sidebar-search-input"
                />
              </form>

              <Sidebar.Items>
                {isAdmin ? (
                  <Sidebar.ItemGroup>
                    <Sidebar.Item
                      as={NavLink}
                      to="/"
                      icon={HiHome}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      Home
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/adminDashboard"
                      icon={MdDashboardCustomize}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      Admin Home
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/users"
                      icon={HiPencil}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      Manage Users
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/approvePremium"
                      icon={FaCrown}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      Approved Premium
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/approvedContact"
                      icon={MdAddCall}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      Approved Contact Request
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/successStories"
                      icon={HiClipboardList}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      All Success Stories
                    </Sidebar.Item>
                  </Sidebar.ItemGroup>
                ) : (
                  <Sidebar.ItemGroup>
                    <Sidebar.Item
                      as={NavLink}
                      to="/"
                      icon={HiHome}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      Home
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/editBio"
                      icon={HiPencil}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      Edit BioData
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/viewBio"
                      icon={HiUsers}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      View Bio Data
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/contact-request"
                      icon={HiChartPie}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      My Contact Request
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/favoriteBio"
                      icon={HiHeart}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      Favorites BioData
                    </Sidebar.Item>

                    <Sidebar.Item
                      as={NavLink}
                      to="/dashboard/createStory"
                      icon={HiClipboardList}
                      className={({ isActive }) =>
                        isActive
                          ? "sidebar-item-active"
                          : "sidebar-item"
                      }
                    >
                      Create Success Story
                    </Sidebar.Item>
                  </Sidebar.ItemGroup>
                )}

                {/* Shared links */}
                <Sidebar.ItemGroup>
                  <Sidebar.Item
                    onClick={handleLogOut}
                    icon={HiLogout}
                    className="sidebar-logout"
                    style={{ cursor: 'pointer' }}
                  >
                    LogOut
                  </Sidebar.Item>

                  <Sidebar.Item
                    as={NavLink}
                    to="/aboutUs"
                    icon={HiInformationCircle}
                    className="sidebar-item"
                  >
                    About Us
                  </Sidebar.Item>

                  <Sidebar.Item
                    as={NavLink}
                    to="/contactUs"
                    icon={TiContacts}
                    className="sidebar-item"
                  >
                    Contact Us
                  </Sidebar.Item>
                </Sidebar.ItemGroup>

              </Sidebar.Items>
            </div>
          </Sidebar>
        </Drawer.Items>
      </Drawer>
    </>
  );
};

export default DashBoard;
