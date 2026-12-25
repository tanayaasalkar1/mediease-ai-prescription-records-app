import React, { useState } from "react";
import "./Login.css";
import logo from "../../assets/mediease-logo.svg";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosClient from "../../utils/axiosClient";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Password show/hide
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(!showPassword);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Password validation
    if (name === "password") {
      if (value.length < 8) {
        setError("Password must be at least 8 characters long.");
      } else if (!/[A-Z]/.test(value)) {
        setError("Password must contain at least one uppercase letter.");
      } else if (!/[0-9]/.test(value)) {
        setError("Password must contain at least one number.");
      } else {
        setError("");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (error) {
      toast.error("Please fix password issues before logging in.");
      return;
    }

    try {
      const response = await axiosClient.post("/api/auth/login", formData, {
        withCredentials: true,
      });

      if (response.data.success) {
        toast.success("Login Successful!", {
          position: "top-right",
          autoClose: 1500,
        });

        setTimeout(() => {
          navigate("/patients");
        }, 1600);
      } else {
        toast.error(response.data.message || "Invalid Email or Password");
      }
    } catch (err) {
      toast.error("Backend error! Try again.");
    }
  };

  const handleDemoLogin = () => {
    navigate("/patients", { state: { demoMode: true } });
  };

  return (
    <div className="login-container">
      <aside className="login-side">
        <div className="login-brand">
          <img src={logo} alt="" />
          <span>MediEase</span>
        </div>
        <h1>Your patients and prescriptions, in one place.</h1>
      </aside>

      <main className="login-main">
        <div className="login-box">
          <h2>Log in</h2>
          <p>Access your MediEase dashboard</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={togglePassword}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {error && <p className="error-message">{error}</p>}
            </div>

            <button type="submit" className="login-btn">Log in</button>
          </form>

          <button type="button" className="demo-btn" onClick={handleDemoLogin}>
            Explore demo dashboard
          </button>
          <p className="demo-note">No login required for demo access.</p>

          <p className="register-text">
            New to MediEase?{" "}
            <button type="button" onClick={() => navigate("/register")}>
              Register here
            </button>
          </p>
        </div>
      </main>

      <ToastContainer />
    </div>
  );
}

export default Login;