import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebaradmin from "./Sidebaradmin";
import "./AppointmentPage.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AppointmentPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    appointmentDate: "",
    reason: "",
    patientId: "",
    doctorId: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchAppointments();
    fetchPatients();
    fetchDoctors();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/appointments/getAllDTO");
      setAppointments(res.data);
    } catch (err) {
      toast.error("Failed to fetch appointments");
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/admin/patients");
      setPatients(res.data);
    } catch (err) {
      toast.error("Failed to fetch patients");
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/admin/doctors");
      setDoctors(res.data);
    } catch (err) {
      toast.error("Failed to fetch doctors");
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      appointmentDate: form.appointmentDate,
      reason: form.reason,
      patient: { patientId: form.patientId },
      doctor: { doctorId: form.doctorId },
    };
    try {
      if (editingId) {
        await axios.put(`http://localhost:8082/api/appointments/${editingId}`, payload);
        toast.success("Appointment updated successfully");
        setEditingId(null);
      } else {
        await axios.post("http://localhost:8082/api/appointments/create", payload);
        toast.success("Appointment created successfully");
      }
      setForm({ appointmentDate: "", reason: "", patientId: "", doctorId: "" });
      fetchAppointments();
    } catch (err) {
      toast.error("Error saving appointment");
    }
  };

  const handleEdit = (appt) => {
    setForm({
      appointmentDate: appt.appointmentDate.slice(0, 16),
      reason: appt.reason,
      patientId: appt.patientId,
      doctorId: appt.doctorId,
    });
    setEditingId(appt.appointmentId);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      try {
        await axios.delete(`http://localhost:8082/api/appointments/${id}`);
        toast.info("Appointment deleted");
        fetchAppointments();
      } catch (err) {
        toast.error("Error deleting appointment");
      }
    }
  };

  return (
    <div className="appointment-container">
      <Sidebaradmin active="appointments" />

      <main className="appointment-page">
        <h2>Appointments</h2>

        {/* Toast container */}
        <ToastContainer position="top-right" autoClose={2000} hideProgressBar />

        {/* Appointment Form */}
        <form className="appointment-form" onSubmit={handleSubmit}>
          <input
            type="datetime-local"
            name="appointmentDate"
            value={form.appointmentDate}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="reason"
            placeholder="Reason"
            value={form.reason}
            onChange={handleChange}
            required
          />
          <select name="patientId" value={form.patientId} onChange={handleChange} required>
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p.patientId} value={p.patientId}>
                {p.name}
              </option>
            ))}
          </select>
          <select name="doctorId" value={form.doctorId} onChange={handleChange} required>
            <option value="">Select Doctor</option>
            {doctors.map((d) => (
              <option key={d.doctorId} value={d.doctorId}>
                {d.name}
              </option>
            ))}
          </select>
          <button type="submit">
            {editingId ? "Update Appointment" : "Add Appointment"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ appointmentDate: "", reason: "", patientId: "", doctorId: "" });
              }}
            >
              Cancel
            </button>
          )}
        </form>

        {/* Appointments Table */}
        <table className="appointment-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date & Time</th>
              <th>Reason</th>
              <th>Patient ID</th>
              <th>Patient Name</th>
              <th>Doctor ID</th>
              <th>Doctor Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length ? (
              appointments.map((a) => (
                <tr key={a.appointmentId}>
                  <td>{a.appointmentId}</td>
                  <td>{new Date(a.appointmentDate).toLocaleString()}</td>
                  <td>{a.reason}</td>
                  <td>{a.patientId}</td>
                  <td>{a.patientName}</td>
                  <td>{a.doctorId}</td>
                  <td>{a.doctorName}</td>
                  <td>
                    <button onClick={() => handleEdit(a)}>Edit</button>
                    <button onClick={() => handleDelete(a.appointmentId)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="no-data">
                  No appointments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default AppointmentPage;
