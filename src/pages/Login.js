import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./LoginPage.css";

const LoginPage = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:8082/auth/login", form);

      // Save user info in localStorage
      localStorage.setItem("user", JSON.stringify(res.data));

      const role = res.data.role;

      if (role === "PATIENT" && res.data.patientId) {
        // Store patientId for patient dashboard
        localStorage.setItem("patientId", res.data.patientId);
      } else if (role === "DOCTOR") {
        // Fetch doctor info using email to get doctorId
        const doctorRes = await axios.get(
          "http://localhost:8082/api/doctors/getAll"
        );
        const doctor = doctorRes.data.find(
          (d) => d.email === res.data.email
        );
        if (doctor) {
          localStorage.setItem("doctorId", doctor.doctorId);
        }
      }

      // Show success toast
      toast.success(`Welcome ${res.data.username}! Redirecting...`, {
        autoClose: 2000,
      });

      // Redirect based on role
      setTimeout(() => {
        if (role === "ADMIN") navigate("/dashboard/admin");
        else if (role === "DOCTOR") navigate("/dashboard/doctor");
        else if (role === "PATIENT") navigate("/dashboard/patient");
      }, 2000);
    } catch (err) {
      if (err.response) {
        setError(err.response.data || "Login failed");
      } else {
        setError("Server error");
       }
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don’t have an account? <a href="/register">Register here</a>
      </p>
    </div>
  );
};

export default LoginPage;
