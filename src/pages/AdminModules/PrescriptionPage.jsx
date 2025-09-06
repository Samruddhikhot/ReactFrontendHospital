import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import "./PrescriptionPage.css";
import Sidebaradmin from "./Sidebaradmin";

const PrescriptionPage = () => {
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const res = await axios.get("http://localhost:8082/api/prescriptions/getAll");
      setPrescriptions(res.data);
    } catch (err) {
      console.error("Error fetching prescriptions:", err);
    }
  };

const downloadPDF = (p) => {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(18);
  doc.text("Prescription", 105, 15, null, null, "center");

  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Prescription ID:", 10, 30);
  doc.setFont("helvetica", "normal");
  doc.text(`${p.id}`, 50, 30);

  doc.setFont("helvetica", "bold");
  doc.text("Patient ID:", 10, 40);
  doc.setFont("helvetica", "normal");
  doc.text(`${p.patientId}`, 50, 40);

  doc.setFont("helvetica", "bold");
  doc.text("Patient Name:", 10, 50);
  doc.setFont("helvetica", "normal");
  doc.text(`${p.patientName}`, 50, 50);

  doc.setFont("helvetica", "bold");
  doc.text("Doctor ID:", 10, 60);
  doc.setFont("helvetica", "normal");
  doc.text(`${p.doctorId}`, 50, 60);

  doc.setFont("helvetica", "bold");
  doc.text("Date:", 10, 70);
  doc.setFont("helvetica", "normal");
  doc.text(`${p.prescribedDate}`, 50, 70);

  doc.setFont("helvetica", "bold");
  doc.text("Medicine:", 10, 80);
  doc.setFont("helvetica", "normal");
  doc.text(`${p.medicine}`, 50, 80);

  doc.setFont("helvetica", "bold");
  doc.text("Dosage:", 10, 90);
  doc.setFont("helvetica", "normal");
  doc.text(`${p.dosage}`, 50, 90);

  doc.setFont("helvetica", "bold");
  doc.text("Instructions:", 10, 100);
  doc.setFont("helvetica", "normal");
  doc.text(`${p.instructions}`, 50, 100);

  // Optional line separator
  doc.setLineWidth(0.5);
  doc.line(10, 105, 200, 105);

  // Save PDF
  doc.save(`Prescription_${p.id}.pdf`);
};


  return (
    <div className="page-container">
      {/* Sidebar */}
            <Sidebaradmin active="prescriptions" />

      {/* Main Content */}
      <main className="main-content prescription-page">
        <h2>Prescription List</h2>

        <table className="prescription-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Patient ID</th>
              <th>Patient Name</th>
              <th>Doctor ID</th>
              <th>Medicine</th>
              <th>Dosage</th>
              <th>Instructions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.length ? (
              prescriptions.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.prescribedDate}</td>
                  <td>{p.patientId || "-"}</td>
                  <td>{p.patientName || "-"}</td>
                  <td>{p.doctorId || "-"}</td>
                  <td>{p.medicine}</td>
                  <td>{p.dosage}</td>
                  <td>{p.instructions}</td>
                  <td>
                    <button className="pdf-btn" onClick={() => downloadPDF(p)}>
                      Download PDF
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="no-data">
                  No prescriptions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default PrescriptionPage;
