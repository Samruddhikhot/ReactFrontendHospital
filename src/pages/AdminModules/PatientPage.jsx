import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./PatientPage.css";
import Sidebaradmin from "./Sidebaradmin";

const PatientPage = () => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patientId: null,
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    doctorId: "",
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchPatients();
    fetchDoctors();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await axios.get("http://localhost:8082/api/admin/patients");
      setPatients(response.data);
    } catch (error) {
      console.error("Error fetching patients:", error);
      toast.error("Failed to fetch patients");
    }
  };

  const fetchDoctors = async () => {
    try {
      const response = await axios.get("http://localhost:8082/api/admin/doctors");
      setDoctors(response.data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
      toast.error("Failed to fetch doctors");
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      dob: form.dob,
      gender: form.gender,
      doctorId: form.doctorId ? parseInt(form.doctorId) : null,
    };

    try {
      if (isEditing) {
        await axios.put(`http://localhost:8082/api/admin/patient/${form.patientId}`, payload);
        toast.success("Patient updated successfully!");
      } else {
        await axios.post("http://localhost:8082/api/admin/patient", payload);
        toast.success("Patient added successfully!");
      }
      fetchPatients();
      resetForm();
    } catch (error) {
      console.error("Error saving patient:", error);
      toast.error("Failed to save patient");
    }
  };

  const handleEdit = (patient) => {
    setForm({
      patientId: patient.patientId,
      name: patient.name,
      email: patient.email,
      phone: patient.phone,
      dob: patient.dob,
      gender: patient.gender,
      doctorId: patient.doctorId || "",
    });
    setIsEditing(true);
  };

  const confirmDelete = (id) => {
    toast.info(
      <div>
        <p>Are you sure you want to delete this patient?</p>
        <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
          <button
            onClick={async () => {
              try {
                await axios.delete(`http://localhost:8082/api/admin/patient/${id}`);
                toast.dismiss();
                toast.success("Patient deleted successfully!");
                fetchPatients();
              } catch (error) {
                console.error("Error deleting patient:", error);
                toast.dismiss();
                toast.error("Failed to delete patient");
              }
            }}
            style={{
              padding: "5px 10px",
              background: "#d9534f",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss()}
            style={{
              padding: "5px 10px",
              background: "#6c757d",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            No
          </button>
        </div>
      </div>,
      { autoClose: false, closeOnClick: false }
    );
  };

  const resetForm = () => {
    setForm({
      patientId: null,
      name: "",
      email: "",
      phone: "",
      dob: "",
      gender: "",
      doctorId: "",
    });
    setIsEditing(false);
  };

  return (
    <div className="page-container">
      <Sidebaradmin active="patients" />

      <main className="main-content patient-page">
        <h2>Manage Patients</h2>

        <form className="patient-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input type="text" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
          <input type="date" name="dob" value={form.dob} onChange={handleChange} required />
          <select name="gender" value={form.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <select name="doctorId" value={form.doctorId} onChange={handleChange}>
            <option value="">Assign Doctor (optional)</option>
            {doctors.map((doctor) => (
              <option key={doctor.doctorId} value={doctor.doctorId}>
                {doctor.doctorId} - {doctor.name}
              </option>
            ))}
          </select>
          <div className="form-buttons">
            <button type="submit">{isEditing ? "Update Patient" : "Add Patient"}</button>
            {isEditing && <button type="button" className="cancel-btn" onClick={resetForm}>Cancel</button>}
          </div>
        </form>

        <table className="patient-table">
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Doctor ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.length ? (
              patients.map((patient) => (
                <tr key={patient.patientId}>
                  <td>{patient.patientId}</td>
                  <td>{patient.name}</td>
                  <td>{patient.email}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.dob}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.doctorId || "-"}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(patient)}>Edit</button>
                    <button className="delete-btn" onClick={() => confirmDelete(patient.patientId)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="8" className="no-data">No patients found</td></tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default PatientPage;
