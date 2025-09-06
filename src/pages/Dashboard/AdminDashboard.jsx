import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar, Pie } from "react-chartjs-2";
//import Sidebar from "../../components/Sidebar";
import "./AdminDashboard.css";
//import Sidebar from "../AdminModules/Sidebaradmin";
import Sidebaradmin from "../AdminModules/Sidebaradmin";



import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";



ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend, Title);

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    bills: 0,
    prescriptions: 0,
  });

  const [billAmounts, setBillAmounts] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [docRes, patRes, billRes, presRes] = await Promise.all([
          axios.get("http://localhost:8082/api/doctors/getAll"),
          axios.get("http://localhost:8082/api/patients/getAll"),
          axios.get("http://localhost:8082/api/billings/getAll"),
          axios.get("http://localhost:8082/api/prescriptions/getAll"),
        ]);

        setStats({
          doctors: docRes.data.length,
          patients: patRes.data.length,
          bills: billRes.data.length,
          prescriptions: presRes.data.length,
        });

        setBillAmounts(billRes.data.map((b) => b.amount || 0));
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };

    fetchStats();
  }, []);

  const revenueData = {
    labels: billAmounts.map((_, idx) => `Bill ${idx + 1}`),
    datasets: [
      {
        label: "Revenue",
        data: billAmounts,
        backgroundColor: "rgba(75,192,192,0.6)",
      },
    ],
  };

  const userData = {
    labels: ["Doctors", "Patients"],
    datasets: [
      {
        label: "Users",
        data: [stats.doctors, stats.patients],
        backgroundColor: ["#36A2EB", "#FF6384"],
      },
    ],
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <Sidebaradmin active="dashboard" />
      

      <main className="main-content">
        <div className="dashboard-header">
          <h1>Welcome, Admin!</h1>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        <p>
          Welcome to the Hospital Management System! 🚑💻 You're logged in as an administrator
        </p>

        <section className="summary-cards">
          <div className="summary-card">
            <h3>Doctors</h3>
            <p>{stats.doctors}</p>
          </div>
          <div className="summary-card">
            <h3>Patients</h3>
            <p>{stats.patients}</p>
          </div>
          <div className="summary-card">
            <h3>Bills</h3>
            <p>{stats.bills}</p>
          </div>
          <div className="summary-card">
            <h3>Prescriptions</h3>
            <p>{stats.prescriptions}</p>
          </div>
        </section>

        <section className="analytics-charts">
          <div className="chart-box">
            <h3>Revenue Chart</h3>
            <Bar data={revenueData} />
          </div>
          <div className="chart-box">
            <h3>User Stats</h3>
            <Pie data={userData} />
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
