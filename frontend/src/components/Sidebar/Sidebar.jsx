
import React, { useState, useEffect } from "react";
import { assets } from "../../assets/assets";
import "./Sidebar.css";
import {
  FiUsers,
  FiPlusSquare,
  FiLogOut,
  FiMenu,
  FiX
} from "react-icons/fi";
import {
  NavLink,
  useNavigate,
  useLocation
} from "react-router-dom";
import { toast } from "react-toastify";
import axiosClient from "../../utils/axiosClient";

const Sidebar = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const demoMode = location.state?.demoMode === true;

  const [isOpen, setIsOpen] = useState(
    window.innerWidth > 768
  );

  useEffect(() => {
    const handleResize = () => {
      setIsOpen(window.innerWidth > 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleLogout = async () => {

    // DEMO MODE LOGOUT
    if (demoMode) {
      toast.info("Demo session ended successfully!");

      navigate("/login", { replace: true });
      return;
    }

    // NORMAL BACKEND LOGOUT
    try {
      const response = await axiosClient.post(
        "/api/auth/logout"
      );

      if (response.data.success) {
        toast.info("You have logged out successfully!", {
          position: "top-right",
          autoClose: 1500,
          theme: "colored",
          style: {
            backgroundColor: "#1e3a8a",
            color: "#fff",
            borderRadius: "8px",
            fontWeight: "500",
          },
          icon: "👋",
        });

        setTimeout(() => {
          navigate("/");
        }, 1600);

      } else {
        toast.error("Logout failed!");
      }

    } catch (error) {
      toast.error("Server error during logout!");
    }
  };

  return (
    <div className="sidebar-layout">

      {/* MOBILE MENU */}
      <div
        className="mobile-menu-icon"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </div>

      {/* SIDEBAR */}
      <div
        className={`sidebar-div-main ${
          isOpen ? "open" : "closed"
        }`}
      >
        <div className="doc-logo">
          <img
            className="doc-img"
            src={assets.doc_logo}
            alt="MediEase Logo"
          />
        </div>

        <ul>
          <li>
            <FiUsers className="menu-icon" />
            <NavLink
              to="/patients"
              state={demoMode ? { demoMode: true } : null}
            >
              View All Patients
            </NavLink>
          </li>

          <li>
            <FiPlusSquare className="menu-icon" />
            <NavLink
              to="/add-patient"
              state={demoMode ? { demoMode: true } : null}
            >
              Add New Patient
            </NavLink>
          </li>

          <li onClick={handleLogout}>
            <FiLogOut
              className="menu-icon"
              style={{ color: "red" }}
            />
            <span
              style={{
                color: "red",
                cursor: "pointer"
              }}
            >
              Log Out
            </span>
          </li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        {children}
      </div>

    </div>
  );
};

export default Sidebar;
