import React, { useEffect, useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import "./PatientDashboard.css";

const PatientDashboard = () => {
  const [patient, setPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [billings, setBillings] = useState([]);
  const [profileEdit, setProfileEdit] = useState(false);

  const patientId = localStorage.getItem("patientId");

  const [profileData, setProfileData] = useState({
    name: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    doctorId: "",
  });

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        const [patientRes, appointmentRes, prescriptionRes, billingRes] =
          await Promise.all([
            axios.get(`http://localhost:8082/api/patients/${patientId}`),
            axios.get("http://localhost:8082/api/appointments/getAllDTO"),
            axios.get("http://localhost:8082/api/prescriptions/getAll"),
            axios.get("http://localhost:8082/api/billings/getAll"),
          ]);

        setPatient(patientRes.data);
        setProfileData({
          name: patientRes.data.name,
          dob: patientRes.data.dob,
          gender: patientRes.data.gender,
          email: patientRes.data.email,
          phone: patientRes.data.phone,
          doctorId: patientRes.data.doctorId,
        });

        // Filter only this patient's data
        setAppointments(
          appointmentRes.data.filter(
            (a) => a.patientId === patientRes.data.patientId
          )
        );
        setPrescriptions(
          prescriptionRes.data.filter(
            (p) => p.patientId === patientRes.data.patientId
          )
        );
        setBillings(
          billingRes.data.filter((b) => b.patientId === patientRes.data.patientId)
        );
      } catch (err) {
        console.error("Error fetching patient data:", err);
      }
    };

    if (patientId) fetchPatientData();
  }, [patientId]);

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleProfileSave = async () => {
    try {
      await axios.put(`http://localhost:8082/api/patients/${patientId}`, {
        patientId,
        ...profileData,
      });
      setPatient({ patientId, ...profileData });
      setProfileEdit(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
    }
  };

  const downloadPrescription = (p) => {
    const doc = new jsPDF();
    doc.text(`Prescription ID: ${p.id}`, 10, 10);
    doc.text(`Patient ID: ${p.patientId}`, 10, 20);
    doc.text(`Patient Name: ${patient.name}`, 10, 30);
    doc.text(`Medicine: ${p.medicine}`, 10, 40);
    doc.text(`Dosage: ${p.dosage}`, 10, 50);
    doc.text(`Instructions: ${p.instructions}`, 10, 60);
    doc.text(`Prescribed Date: ${new Date(p.prescribedDate).toLocaleDateString()}`, 10, 70);
    doc.save(`Prescription_${p.id}.pdf`);
  };

  const downloadBilling = (b) => {
    const doc = new jsPDF();
    doc.text(`Billing ID: ${b.billingId}`, 10, 10);
    doc.text(`Patient ID: ${b.patientId}`, 10, 20);
    doc.text(`Patient Name: ${patient.name}`, 10, 30);
    doc.text(`Amount: ₹${b.amount}`, 10, 40);
    doc.text(`Description: ${b.description}`, 10, 50);
    doc.text(`Date: ${new Date(b.billingDate).toLocaleDateString()}`, 10, 60);
    doc.text(`Status: ${b.status}`, 10, 70);
    doc.save(`Billing_${b.billingId}.pdf`);
  };

  if (!patient) return <div>Loading...</div>;

    const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="patient-dashboard">
      <header className="welcome-banner">
        <h1>Welcome, {patient.name}!</h1>
        <p>Patient ID: {patient.patientId}</p>

      </header>

      {/* Appointments */}
<section className="dashboard-section">
  <h2>My Appointments</h2>
  <table>
    <thead>
      <tr>
        <th>Date & Time</th>
        <th>Doctor</th>
        <th>Reason</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {appointments.map((a) => {
        const appointmentDate = new Date(a.appointmentDate);
        const now = new Date();
        const status = appointmentDate < now ? "Completed" : "Upcoming";

        return (
          <tr key={a.appointmentId}>
            <td>{appointmentDate.toLocaleString()}</td>
            <td>{a.doctorName}</td>
            <td>{a.reason}</td>
            <td style={{ color: status === "Completed" ? "green" : "blue" }}>
              {status}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
</section>

      {/* Prescriptions */}
      <section className="dashboard-section">
        <h2>My Prescriptions</h2>
        <table>
          <thead>
            <tr>
              <th>Medicine</th>
              <th>Dosage</th>
              <th>Instructions</th>
              <th>Prescribed Date</th>
              <th>Doctor</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((p) => (
              <tr key={p.id}>
                <td>{p.medicine}</td>
                <td>{p.dosage}</td>
                <td>{p.instructions}</td>
                <td>{new Date(p.prescribedDate).toLocaleDateString()}</td>
                <td>{p.doctorName || p.doctorId}</td>
                <td>
                  <button onClick={() => downloadPrescription(p)}>Download PDF</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Billings */}
      <section className="dashboard-section">
        <h2>Billing History</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Description</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {billings.map((b) => (
              <tr key={b.billingId}>
                <td>{new Date(b.billingDate).toLocaleDateString()}</td>
                <td>₹{b.amount}</td>
                <td>{b.description}</td>
                <td>{b.status}</td>
                <td>
                  <button onClick={() => downloadBilling(b)}>Download PDF</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Profile */}
      <section className="dashboard-section">
        <h2>Profile Settings</h2>
        {profileEdit ? (
          <div className="profile-form">
            <label>
              Name:
              <input
                type="text"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              DOB:
              <input
                type="date"
                name="dob"
                value={profileData.dob}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Gender:
              <select
                name="gender"
                value={profileData.gender}
                onChange={handleProfileChange}
              >
                <option value="">-- Select --</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </label>
            <label>
              Email:
              <input
                type="email"
                name="email"
                value={profileData.email}
                onChange={handleProfileChange}
              />
            </label>
            <label>
              Phone:
              <input
                type="text"
                name="phone"
                value={profileData.phone}
                onChange={handleProfileChange}
              />
            </label>
            

            <button onClick={handleProfileSave}>Save</button>
            <button onClick={() => setProfileEdit(false)}>Cancel</button>
          </div>
        ) : (
          <div className="profile-info">
            <p><strong>Name:</strong> {patient.name}</p>
            <p><strong>DOB:</strong> {patient.dob}</p>
            <p><strong>Gender:</strong> {patient.gender}</p>
            <p><strong>Email:</strong> {patient.email}</p>
            <p><strong>Phone:</strong> {patient.phone}</p>
            <button onClick={() => setProfileEdit(true)}>Edit Profile</button>
          </div>

        )}
<br></br> 
        <button className="logout-btn" onClick={handleLogout}>Logout</button>

      </section>

      
         
    </div>
  );
};

export default PatientDashboard;
