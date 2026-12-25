import React, { useState } from "react";
import "./Register.css";
import logo from "../../assets/mediease-logo.svg";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axiosClient from "../../utils/axiosClient";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(!showPassword);

  // handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // simple password validation
    if (name === "password") {
      if (value.length < 8) {
        setError("Password must be at least 8 characters.");
      } else if (!/[A-Z]/.test(value)) {
        setError("Password must contain at least 1 uppercase letter.");
      } else if (!/[0-9]/.test(value)) {
        setError("Password must contain at least 1 number.");
      } else {
        setError("");
      }
    }
  };

  // submit registration data
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (error) {
      toast.error("Fix password errors before registering.");
      return;
    }

    try {
      const response = await axiosClient.post("/api/auth/register", formData, {
        withCredentials: true,
      });

      if (response.data.success) {
        toast.success("Registration successful!", { autoClose: 1500 });

        setTimeout(() => {
          navigate("/login");
        }, 1600);
      } else {
        toast.error(response.data.message || "Something went wrong.");
      }
    } catch (error) {
      toast.error("Backend error! Try again.");
    }
  };

  return (
    <div className="register-container">
      <aside className="register-side">
        <div className="register-brand">
          <img src={logo} alt="" />
          <span>MediEase</span>
        </div>
        <h1>Join MediEase and manage patients smarter.</h1>
      </aside>

      <main className="register-main">
        <div className="register-box">
          <h2>Create account</h2>
          <p>Set up your doctor account</p>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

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
                  placeholder="Create a strong password"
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
              <p className="error-message">{error}</p>
            </div>

            <button type="submit" className="register-btn">Register</button>
          </form>
        </div>
      </main>

      <ToastContainer />
    </div>
  );
}

export default Register;