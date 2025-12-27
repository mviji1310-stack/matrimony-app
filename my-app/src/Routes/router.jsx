import React from "react";
import { createBrowserRouter } from "react-router-dom";

// Layouts
import MainLayout from "../Layout/MainLayout";
import DashBoardLayout from "../Layout/DashBoardLayout";

// Public Pages
import LoginOTP from "../Pages/Login/Login";
import Home from "../Pages/Home/Home/Home";
import Error from "../Pages/ErrorPage/Error";
import AboutUs from "../Pages/AboutUs/AboutUs";
import ContactUs from "../Pages/ContactUs/ContactUs";
import BioData from "../Pages/BioData/BioData/BioData";
import BioDataDetails from "../Pages/BioData/BioDataDetails/BioDataDetails";
import SuccessStoryDetails from "../Pages/Home/SuccessStory/SuccessStoryDetails";

// Dashboard Pages
import DashBoardHome from "../Pages/DashBoard/DashBoardHome/DashBoardHome";
import EditBioData from "../Pages/DashBoard/EditBioData/EditBioData";
import ViewBio from "../Pages/DashBoard/ViewBio/ViewBio";
import ContactRequest from "../Pages/DashBoard/ContactRequest/ContactRequest";
import FavoriteBio from "../Pages/DashBoard/FavoriteBio/FavoriteBio";
import CreateStory from "../Pages/DashBoard/CreateStory/CreateStory";

// User Payment Page
import Payment from "../Pages/BioData/Payment/Payment";

// Admin Pages
import AdminDashboard from "../Pages/DashBoard/Admin Dashboard/AdminDashboard/AdminDashboard";
import ManageUsers from "../Pages/DashBoard/Admin Dashboard/ManageUsers/ManageUsers";
import ApprovePremium from "../Pages/DashBoard/Admin Dashboard/ApprovePremium/ApprovePremium";
import ApproveContact from "../Pages/DashBoard/Admin Dashboard/ApproveContact/ApproveContact";
import SuccessStories from "../Pages/DashBoard/Admin Dashboard/SuccessStories/SuccessStories";

// Route protection
import PrivateRoute from "./PrivateRoute";
import AdminRoutes from "./AdminRoutes";

const router = createBrowserRouter([
  {
    path: "/home",
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      { path: "", element: <Home /> }, // ✅ fixed
      { path: "aboutUs", element: <AboutUs /> },
      { path: "contactUs", element: <ContactUs /> },
      { path: "biodata", element: <BioData /> },
      { path: "biodata/:id", element: <BioDataDetails /> },
      { path: "successReview/:id", element: <SuccessStoryDetails /> },
    ],
  },

  {
    path: "payment/:id",
    element: (
      <PrivateRoute>
        <Payment />
      </PrivateRoute>
    ),
  },
  {
    path: "aboutUs",
    element: <AboutUs />,
  },
  {
    path: "contactUs",
    element: <ContactUs />,
  },
  {
    path: "login",
    element: <LoginOTP />,
  },

  // Dashboard
  {
    path: "dashboard",
    element: (
      <PrivateRoute>
        <DashBoardLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <DashBoardHome /> },
      { path: "editBio", element: <EditBioData /> },
      { path: "viewBio", element: <ViewBio /> },
      { path: "contact-request", element: <ContactRequest /> },
      { path: "favoriteBio", element: <FavoriteBio /> },
      { path: "createStory", element: <CreateStory /> },

      // admin routes
      {
        path: "adminDashboard",
        element: (
          <AdminRoutes>
            <AdminDashboard />
          </AdminRoutes>
        ),
      },
      {
        path: "users",
        element: (
          <AdminRoutes>
            <ManageUsers />
          </AdminRoutes>
        ),
      },
      {
        path: "approvePremium",
        element: (
          <AdminRoutes>
            <ApprovePremium />
          </AdminRoutes>
        ),
      },
      {
        path: "approvedContact",
        element: (
          <AdminRoutes>
            <ApproveContact />
          </AdminRoutes>
        ),
      },
      {
        path: "successStories",
        element: (
          <AdminRoutes>
            <SuccessStories />
          </AdminRoutes>
        ),
      },
    ],
  },
]);

export default router;
