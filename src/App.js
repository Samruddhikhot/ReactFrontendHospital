"use client"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState, useRef, useEffect } from "react"
import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import { useSelector } from "react-redux"
import "./App.css"

import AppNavbar from "./components/AppNavbar"
import Sidebar from "./components/Sidebar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Departments from "./pages/Departments"
import Login from "./pages/Login"
import Registration from "./pages/Registration"

import AdminPage from "./pages/AdminModules/AdminPage";
import DoctorPage from "./pages/AdminModules/DoctorPage";
import PatientPage from "./pages/AdminModules/PatientPage";
import BillingPage from "./pages/AdminModules/BillingPage";
import AppointmentPage from "./pages/AdminModules/AppointmentPage";
import PrescriptionPage from "./pages/AdminModules/PrescriptionPage";

import PrivateRoute from "./components/ProtectedRoute";

import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import DoctorDashboard from "./pages/Dashboard/DoctorDashboard"
import PatientDashboard from "./pages/Dashboard/PatientDashboard"
import Sidebaradmin from "./pages/AdminModules/Sidebaradmin"



function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const footerRef = useRef(null)
  const { isAuthenticated, role } = useSelector((s) => s.auth)

  const scrollToFooter = () => {
    if (footerRef.current) footerRef.current.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="app-shell d-flex flex-column min-vh-100 sticky-footer">

       <ScrollToTop />
      <AppNavbar onHamburger={() => setSidebarOpen(true)} onEmergencyClick={scrollToFooter} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        {/* your routes/components */}
      <ToastContainer position="top-right" autoClose={3000} />
      <main className="container my-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/login" element={<Login /> }/>
          <Route path="/register" element={<Registration />} />
          
{/* Admin Routes */}
        <Route path="/dashboard/admin" element={
          <PrivateRoute allowedRoles={["ADMIN"]}><AdminDashboard /></PrivateRoute>
        }/>
        <Route path="/doctors" element={
          <PrivateRoute allowedRoles={["ADMIN"]}><DoctorPage /></PrivateRoute>
        }/>
        <Route path="/patients" element={
          <PrivateRoute allowedRoles={["ADMIN"]}><PatientPage /></PrivateRoute>
        }/>
        <Route path="/billing" element={
          <PrivateRoute allowedRoles={["ADMIN"]}><BillingPage /></PrivateRoute>
        }/>
        <Route path="/appointments" element={
          <PrivateRoute allowedRoles={["ADMIN"]}><AppointmentPage /></PrivateRoute>
        }/>
        <Route path="/prescriptions" element={
          <PrivateRoute allowedRoles={["ADMIN"]}><PrescriptionPage /></PrivateRoute>
        }/>
        <Route path="/admin" element={
          <PrivateRoute allowedRoles={["ADMIN"]}><AdminPage /></PrivateRoute>
        }/>

        {/* Doctor Routes */}
        <Route path="/dashboard/doctor" element={
          <PrivateRoute allowedRoles={["DOCTOR"]}><DoctorDashboard /></PrivateRoute>
        }/>

        {/* Patient Routes */}
        <Route path="/dashboard/patient" element={
          <PrivateRoute allowedRoles={["PATIENT"]}><PatientDashboard /></PrivateRoute>
        }/>



          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer footerRef={footerRef} />
    </div>
  )
}

export default App
