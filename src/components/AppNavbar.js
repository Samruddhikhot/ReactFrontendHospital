"use client"
import { Link, NavLink, useLocation } from "react-router-dom"

function AppNavbar({ onHamburger, onEmergencyClick }) {
  const location = useLocation()

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container">
        <button className="btn btn-outline-secondary me-2" onClick={onHamburger} aria-label="Open menu">
          <span className="navbar-toggler-icon">
            {/* Bootstrap does icons via background image for navbar-toggler-icon if navbar-light; here provide simple lines */}
            <span
              style={{ display: "inline-block", width: 18, height: 2, background: "#6c757d", marginRight: 2 }}
            ></span>
            <span
              style={{ display: "inline-block", width: 18, height: 2, background: "#6c757d", marginRight: 2 }}
            ></span>
            <span style={{ display: "inline-block", width: 18, height: 2, background: "#6c757d" }}></span>
          </span>
        </button>
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <img
            alt="Unity Healthcare Center logo"
            src="/images/logo.png"
            style={{ width: 36, height: 36, objectFit: "cover", borderRadius: 4 }}
          />
          <span className="ms-2 fw-semibold text-primary">Unity Healthcare Center</span>
        </Link>

        <div className="collapse navbar-collapse show">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link ${isActive && location.pathname === "/" ? "active fw-semibold" : ""}`
                }
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about-us" className={({ isActive }) => `nav-link ${isActive ? "active fw-semibold" : ""}`}>
                About Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? "active fw-semibold" : ""}`}>
                Services
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/departments"
                className={({ isActive }) => `nav-link ${isActive ? "active fw-semibold" : ""}`}
              >
                Departments
              </NavLink>
            </li>
          </ul>
          <button onClick={onEmergencyClick} className="btn btn-danger ms-auto">
            Emergency Contact
          </button>
        </div>
      </div>
    </nav>
  )
}

export default AppNavbar
