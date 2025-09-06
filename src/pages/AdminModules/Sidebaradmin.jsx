import "./Sidebaradmin.css"; // separate CSS

const Sidebaradmin = ({ active }) => {
  return (
    <aside className="admin-sidebar">
      <h2>Admin Panel</h2>
      <ul>
        <li><a href="/dashboard/admin" className={active === "dashboard" ? "active" : ""}>Dashboard</a></li>
        <li><a href="/doctors" className={active === "doctors" ? "active" : ""}>Doctors</a></li>
        <li><a href="/patients" className={active === "patients" ? "active" : ""}>Patients</a></li>
        <li><a href="/billing" className={active === "billing" ? "active" : ""}>Billing</a></li>
        <li><a href="/prescriptions" className={active === "prescriptions" ? "active" : ""}>Prescriptions</a></li>
        <li><a href="/appointments" className={active === "appointments" ? "active" : ""}>Appointments</a></li>
        <li><a href="/admin" className={active === "admin" ? "active" : ""}>Admin Settings</a></li>
      </ul>
    </aside>
  );
};

export default Sidebaradmin;
