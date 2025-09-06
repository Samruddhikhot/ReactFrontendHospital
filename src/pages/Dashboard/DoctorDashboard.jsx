import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
import "./DoctorDashboard.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DoctorDashboard = () => {
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [weeklySummary, setWeeklySummary] = useState({ appointments: 0, prescriptions: 0 });
  const [patients, setPatients] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [searchQuery, setSearchQuery] = useState("");
  // eslint-disable-next-line no-unused-vars
  const [searchResults, setSearchResults] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [newPrescription, setNewPrescription] = useState({
    patientId: "",
    medicine: "",
    dosage: "",
    instructions: ""
  });
  const [weeklyChartData, setWeeklyChartData] = useState({ appointments: [], prescriptions: [], labels: [] });

  const doctorId = localStorage.getItem("doctorId");

  // Fetch doctor info
  useEffect(() => {
    if (!doctorId) return;
    axios.get(`http://localhost:8082/api/doctors/${doctorId}`)
      .then(res => setDoctor(res.data))
      .catch(err => console.error(err));
  }, [doctorId]);

  // Fetch all appointments
  useEffect(() => {
    if (!doctorId) return;
    axios.get(`http://localhost:8082/api/appointments/getAllDTO`)
      .then(res => setAppointments(res.data.filter(a => a.doctorId === parseInt(doctorId))))
      .catch(err => console.error(err));
  }, [doctorId]);

  // Today's appointments
  useEffect(() => {
    if (!doctorId) return;
    axios.get(`http://localhost:8082/api/appointments/today?doctorId=${doctorId}`)
      .then(res => setTodayAppointments(res.data))
      .catch(err => console.error(err));
  }, [doctorId]);

  // Weekly summary
  useEffect(() => {
    if (!doctorId) return;
    const fetchSummary = async () => {
      try {
        const apptRes = await axios.get(`http://localhost:8082/api/appointments/weeklySummary?doctorId=${doctorId}`);
        const prescRes = await axios.get(`http://localhost:8082/api/prescriptions/weeklySummary?doctorId=${doctorId}`);
        setWeeklySummary({
          appointments: apptRes.data.count || 0,
          prescriptions: prescRes.data.count || 0
        });

        // Prepare chart data
        setWeeklyChartData({
          labels: apptRes.data.labels || ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          appointments: apptRes.data.counts || [],
          prescriptions: prescRes.data.counts || []
        });
      } catch (err) { console.error(err); }
    };
    fetchSummary();
  }, [doctorId]);

  // Fetch patients
  useEffect(() => {
    axios.get("http://localhost:8082/api/patients/getAll")
      .then(res => setPatients(res.data))
      .catch(err => console.error(err));
  }, []);

  // Fetch prescriptions
  useEffect(() => {
    if (!doctorId) return;
    axios.get("http://localhost:8082/api/prescriptions/getAll")
      .then(res => setPrescriptions(res.data.filter(p => p.doctorId === parseInt(doctorId))))
      .catch(err => console.error(err));
  }, [doctorId]);

  // Search patients
  // eslint-disable-next-line no-unused-vars
  const handleSearch = () => {
    const results = patients.filter(
      p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.patientId.toString() === searchQuery
    );
    setSearchResults(results);
  };

  // Create prescription
  // eslint-disable-next-line no-unused-vars
  const handlePrescriptionSubmit = async e => {
    e.preventDefault();
    if (!newPrescription.patientId || !newPrescription.medicine)
      
      return;

    try {
      const payload = {
        doctor: { doctorId: parseInt(doctorId) },
        patient: { patientId: parseInt(newPrescription.patientId) },
        medicine: newPrescription.medicine,
        dosage: newPrescription.dosage,
        instructions: newPrescription.instructions,
        prescribedDate: new Date().toISOString().split("T")[0]
      };
      const res = await axios.post("http://localhost:8082/api/prescriptions/create", payload);

      const dto = {
        id: res.data.id,
        medicine: res.data.medicine,
        dosage: res.data.dosage,
        instructions: res.data.instructions,
        prescribedDate: res.data.prescribedDate,
        doctorId: doctorId,
        patientId: res.data.patient.patientId,
        patientName: res.data.patient.name
      };
      setPrescriptions([...prescriptions, dto]);
      setNewPrescription({ patientId: "", medicine: "", dosage: "", instructions: "" });
    } catch (err) { console.error(err); }
  };

  if (!doctor) return <div>Loading...</div>;

  const now = new Date();

  const chartData = {
    labels: weeklyChartData.labels,
    datasets: [
      {
        label: "Appointments",
        data: weeklyChartData.appointments,
        backgroundColor: "#4db6ac"
      },
      {
        label: "Prescriptions",
        data: weeklyChartData.prescriptions,
        backgroundColor: "#62d2e3"
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Weekly Appointments & Prescriptions" }
    }
  };


  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="doctor-dashboard">
      <header>
        <h1>Welcome, {doctor.name}</h1>
        <p>Specialization: {doctor.specialization}</p>
        <p>Weekly: {weeklySummary.appointments} Appointments | {weeklySummary.prescriptions} Prescriptions</p>
      </header>

      

      <section>
        <h2>Upcoming Appointments</h2>
        <table>
          <thead><tr><th>Date & Time</th><th>Patient</th><th>Reason</th></tr></thead>
          <tbody>
            {appointments.filter(a => new Date(a.appointmentDate) >= now).map(a => (
              <tr key={a.appointmentId} className="upcoming">
                <td>{new Date(a.appointmentDate).toLocaleString()}</td>
                <td>{a.patientName}</td>
                <td>{a.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      
      <section>
         <h2>Patient Lookup</h2>
         <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Patient name or ID"/>
         <button onClick={handleSearch}>Search</button>
         <table>
           <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th></tr></thead>
           <tbody>
             {searchResults.map(p => (
              <tr key={p.patientId}><td>{p.patientId}</td><td>{p.name}</td><td>{p.email}</td><td>{p.phone}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

       <section>
         <h2>Prescriptions</h2>
         <form onSubmit={handlePrescriptionSubmit}>
           <select value={newPrescription.patientId} onChange={e => setNewPrescription({...newPrescription, patientId: e.target.value})} required>
             <option value="">Select Patient</option>
             {patients.map(p => <option key={p.patientId} value={p.patientId}>{p.name}</option>)}
           </select>
           <input type="text" placeholder="Medicine" value={newPrescription.medicine} onChange={e => setNewPrescription({...newPrescription, medicine: e.target.value})} required />
           <input type="text" placeholder="Dosage" value={newPrescription.dosage} onChange={e => setNewPrescription({...newPrescription, dosage: e.target.value})} />
           <input type="text" placeholder="Instructions" value={newPrescription.instructions} onChange={e => setNewPrescription({...newPrescription, instructions: e.target.value})} />
           <button type="submit">Create</button>
         </form>

         <table>
           <thead><tr><th>Date</th><th>Patient</th><th>Medicine</th><th>Dosage</th><th>Instructions</th></tr></thead>
           <tbody>
             {prescriptions.map(p => (
              <tr key={p.id}>
                <td>{p.prescribedDate}</td>
                <td>{p.patientName}</td>
                <td>{p.medicine}</td>
                <td>{p.dosage}</td>
                <td>{p.instructions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>


      <section>
        <h2>Weekly Summary Chart</h2>
        <Bar data={chartData} options={chartOptions} />
      </section>

        <button className="logout-btn" onClick={handleLogout}>Logout</button>

    </div>
  );
};

export default DoctorDashboard;
