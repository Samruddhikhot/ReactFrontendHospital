"use client"
import { Link } from "react-router-dom"

function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} aria-label="Close menu overlay"></div>}
      <aside className={`sidebar ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="d-flex align-items-center justify-content-between px-3 py-3 border-bottom">
          <h6 className="m-0">Menu</h6>
          <button className="btn btn-sm btn-outline-secondary" onClick={onClose} aria-label="Close menu">
            Close
          </button>
        </div>
        <div className="p-3">
          <div className="list-group">
            <Link to="/login" className="list-group-item list-group-item-action" onClick={onClose}>
              Login
            </Link>
            <Link to="/register" className="list-group-item list-group-item-action" onClick={onClose}>
              Registration
            </Link>
          </div>
        </div>
      </aside>
    </>
  )
}



export default Sidebar


