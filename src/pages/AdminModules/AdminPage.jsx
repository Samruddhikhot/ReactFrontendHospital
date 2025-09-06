import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebaradmin";
import "./AdminSettingsPage.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminPage = () => {
  const [admins, setAdmins] = useState([]);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/admin/getAllAdmins");
      setAdmins(res.data);
    } catch (err) {
      toast.error("Failed to fetch admins");
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(
          `http://localhost:8082/api/admin/updateAdmin/${editingId}`,
          {
            email: form.email,
            password: form.password,
          }
        );
        toast.success("Admin updated successfully");
        setEditingId(null);
      } else {
        await axios.post("http://localhost:8082/auth/register", {
          ...form,
          role: "ADMIN",
        });
        toast.success("Admin added successfully");
      }
      setForm({ username: "", email: "", password: "" });
      fetchAdmins();
    } catch (err) {
      console.error(err);
      toast.error("Error saving admin");
    }
  };

  const handleEdit = (admin) => {
    setForm({ username: admin.username, email: admin.email, password: "" });
    setEditingId(admin.userId);
  };

  const handleDelete = async (id) => {
    if (!id) return;
    if (window.confirm("Are you sure you want to delete this admin?")) {
      try {
        await axios.delete(
          `http://localhost:8082/api/admin/deleteAdmin/${id}`
        );
        toast.info("Admin deleted");
        fetchAdmins();
      } catch (err) {
        console.error(err);
        toast.error("Error deleting admin");
      }
    }
  };

  return (
    <div className="page-container">
      <Sidebar active="admin" />

      <main className="main-content admin-page">
        <h2>System Controls - Admin Settings</h2>

        {/* Toast container */}
        <ToastContainer position="top-right" autoClose={2000} hideProgressBar />

        <form className="admin-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
            disabled={editingId !== null}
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
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <div className="form-buttons">
            <button type="submit">
              {editingId ? "Update Admin" : "Add Admin"}
            </button>
            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setForm({ username: "", email: "", password: "" });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.length ? (
              admins.map((admin) => (
                <tr key={admin.userId}>
                  <td>{admin.username}</td>
                  <td>{admin.email}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(admin)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(admin.userId)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="no-data">
                  No admins found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default AdminPage;
