import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Sidebar from "./Sidebaradmin"; // Reusable Sidebar
import "./DoctorPage.css";

const DoctorPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
  });
  const [editingId, setEditingId] = useState(null);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/admin/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch doctors");
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(
          `http://localhost:8082/api/admin/doctor/${editingId}`,
          form
        );
        toast.success("Doctor updated successfully!");
        setEditingId(null);
      } else {
        await axios.post("http://localhost:8082/api/admin/doctor", form);
        toast.success("Doctor added successfully!");
      }
      setForm({ name: "", email: "", phone: "", specialization: "" });
      fetchDoctors();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save doctor");
    }
  };

  const handleEdit = (doctor) => {
    setForm({
      name: doctor.name || "",
      email: doctor.email || "",
      phone: doctor.phone || "",
      specialization: doctor.specialization || "",
    });
    setEditingId(doctor.doctorId);
  };

  const confirmDelete = (doctorId) => {
    toast.info(
      <div>
        <p>Are you sure you want to delete this doctor?</p>
        <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
          <button
            onClick={async () => {
              try {
                await axios.delete(
                  `http://localhost:8082/api/admin/doctor/${doctorId}`
                );
                toast.dismiss(); // close the confirm toast
                toast.success("Doctor deleted successfully!");
                fetchDoctors();
              } catch (err) {
                console.error(err);
                toast.dismiss();
                toast.error("Failed to delete doctor");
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

  return (
    <div className="page-container">
      <Sidebar active="doctors" />

      <main className="main-content doctor-page">
        <h2>Manage Doctors</h2>

        <form className="doctor-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="specialization"
            placeholder="Specialization"
            value={form.specialization}
            onChange={handleChange}
            required
          />
          <div className="form-buttons">
            <button type="submit">
              {editingId ? "Update Doctor" : "Add Doctor"}
            </button>
            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setForm({
                    name: "",
                    email: "",
                    phone: "",
                    specialization: "",
                  });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <table className="doctor-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Specialization</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length ? (
              doctors.map((doc) => (
                <tr key={doc.doctorId}>
                  <td>{doc.name}</td>
                  <td>{doc.email}</td>
                  <td>{doc.phone}</td>
                  <td>{doc.specialization}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(doc)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => confirmDelete(doc.doctorId)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No doctors found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default DoctorPage;
