import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./BillingPage.css";
import Sidebaradmin from "./Sidebaradmin";

const BillingPage = () => {
  const [billings, setBillings] = useState([]);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    billingId: null,
    billingDate: "",
    amount: "",
    description: "",
    patientId: "",
    status: "PENDING",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [billingStats, setBillingStats] = useState({
    totalBills: 0,
    paidBills: 0,
    pendingBills: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    if (patients.length > 0) fetchBillings();
  }, [patients]);

  useEffect(() => {
    computeBillingStats();
  }, [billings]);

  const fetchPatients = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/admin/patients");
      setPatients(res.data);
    } catch (err) {
      console.error("Error fetching patients:", err);
      toast.error("Failed to fetch patients");
    }
  };

  const fetchBillings = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/billings/getAll");
      setBillings(
        res.data.map((b) => {
          const patient = patients.find((p) => p.patientId === b.patientId);
          return { ...b, patientName: patient ? patient.name : "-" };
        })
      );
    } catch (err) {
      console.error("Error fetching billings:", err);
      toast.error("Failed to fetch billings");
    }
  };

  const computeBillingStats = () => {
    const totalBills = billings.length;
    const paidBills = billings.filter(b => b.status === "PAID").length;
    const pendingBills = billings.filter(b => b.status !== "PAID").length;
    const totalRevenue = billings
      .filter(b => b.status === "PAID")
      .reduce((sum, b) => sum + b.amount, 0);
    setBillingStats({ totalBills, paidBills, pendingBills, totalRevenue });
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.patientId) return toast.error("Please select a patient");

    const payload = {
      billingDate: form.billingDate,
      amount: parseFloat(form.amount),
      description: form.description,
      patientId: parseInt(form.patientId),
      status: form.status,
    };

    try {
      if (isEditing) {
        await axios.put(
          `http://localhost:8082/api/billings/${form.billingId}`,
          payload
        );
        toast.success("Billing updated successfully!");
      } else {
        await axios.post("http://localhost:8082/api/billings/create", payload);
        toast.success("Billing created successfully!");
      }
      resetForm();
      fetchBillings();
    } catch (err) {
      console.error(err);
      toast.error("Error saving billing");
    }
  };

  const handleEdit = (billing) => {
    setForm({
      billingId: billing.billingId,
      billingDate: billing.billingDate,
      amount: billing.amount,
      description: billing.description,
      patientId: billing.patientId || "",
      status: billing.status || "PENDING",
    });
    setIsEditing(true);
  };

  const confirmDelete = (id) => {
    toast.info(
      <div>
        <p>Are you sure you want to delete this billing?</p>
        <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
          <button
            onClick={async () => {
              try {
                await axios.delete(`http://localhost:8082/api/billings/${id}`);
                toast.dismiss();
                toast.success("Billing deleted successfully!");
                fetchBillings();
              } catch (error) {
                console.error("Error deleting billing:", error);
                toast.dismiss();
                toast.error("Failed to delete billing");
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
      billingId: null,
      billingDate: "",
      amount: "",
      description: "",
      patientId: "",
      status: "PENDING",
    });
    setIsEditing(false);
  };

  const downloadPDF = (billing) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Billing Invoice", 105, 15, null, null, "center");
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Billing ID:", 10, 30);
    doc.setFont("helvetica", "normal");
    doc.text(`${billing.billingId}`, 50, 30);
    doc.text("Patient ID:", 10, 40);
    doc.text(`${billing.patientId}`, 50, 40);
    doc.text("Patient Name:", 10, 50);
    doc.text(`${billing.patientName}`, 50, 50);
    doc.text("Date:", 10, 60);
    doc.text(`${billing.billingDate}`, 50, 60);
    doc.text("Amount:", 10, 70);
    doc.text(`₹ ${billing.amount}`, 50, 70);
    doc.text("Status:", 10, 80);
    doc.text(`${billing.status || "PENDING"}`, 50, 80);
    doc.text("Description:", 10, 90);
    doc.text(`${billing.description}`, 50, 90);
    doc.setLineWidth(0.5);
    doc.line(10, 95, 200, 95);
    doc.save(`Billing_${billing.billingId}.pdf`);
  };

  return (
    <div className="billing-container">
      <Sidebaradmin active="billing" />

      <div className="billing-page">
        <h2>Billing Management</h2>

        {/* Summary Cards */}
        <div className="billing-summary">
          <div className="summary-card">
            <h3>Total Bills</h3>
            <p>{billingStats.totalBills}</p>
          </div>
          <div className="summary-card">
            <h3>Paid Bills</h3>
            <p>{billingStats.paidBills}</p>
          </div>
          <div className="summary-card">
            <h3>Pending Bills</h3>
            <p>{billingStats.pendingBills}</p>
          </div>
          <div className="summary-card">
            <h3>Total Revenue</h3>
            <p>₹ {billingStats.totalRevenue}</p>
          </div>
        </div>

        {/* Billing Form */}
        <form className="billing-form" onSubmit={handleSubmit}>
          <input
            type="date"
            name="billingDate"
            value={form.billingDate}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />
          <select
            name="patientId"
            value={form.patientId || ""}
            onChange={handleChange}
            required
          >
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p.patientId} value={p.patientId}>
                {p.name}
              </option>
            ))}
          </select>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="PENDING">Pending</option>
            <option value="PAID">Paid</option>
          </select>
          <div className="form-buttons">
            <button type="submit">{isEditing ? "Update" : "Create"}</button>
            {isEditing && (
              <button type="button" className="cancel-btn" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Billing Table */}
        <table className="billing-table">
          <thead>
            <tr>
              <th>Billing ID</th>
              <th>Date</th>
              <th>Patient ID</th>
              <th>Patient Name</th>
              <th>Amount</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {billings.length ? (
              billings.map((b) => (
                <tr key={b.billingId}>
                  <td>{b.billingId}</td>
                  <td>{b.billingDate}</td>
                  <td>{b.patientId}</td>
                  <td>{b.patientName}</td>
                  <td>{b.amount}</td>
                  <td>{b.description}</td>
                  <td
                    style={{
                      color: b.status === "PAID" ? "green" : "orange",
                    }}
                  >
                    {b.status || "PENDING"}
                  </td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(b)}>
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => confirmDelete(b.billingId)}
                    >
                      Delete
                    </button>
                    <button
                      className="pdf-btn"
                      onClick={() => downloadPDF(b)}
                    >
                      PDF
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="no-data">
                  No billings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BillingPage;
