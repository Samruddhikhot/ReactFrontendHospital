const departments = [
  {
    name: "Cardiology",
    image: "/images/department-cardiology.png",
    head: { name: "Dr. A. Verma", photo: "/images/head-general.png" },
    facilities: ["Cath Lab", "Cardiac ICU", "Echo & Stress Tests"],
    hours: "Mon–Sat: 9AM–6PM",
  },
  {
    name: "Neurology",
    image: "/images/department-neurology.png",
    head: { name: "Dr. E. Park", photo: "/images/head-general.png" },
    facilities: ["Stroke Unit", "EEG/EMG", "Neuro Rehab"],
    hours: "Mon–Fri: 10AM–5PM",
  },
  {
    name: "Orthopedics",
    image: "/images/department-orthopedics.png",
    head: { name: "Dr. R. Singh", photo: "/images/head-general.png" },
    facilities: ["Arthroscopy", "Joint Replacement", "Sports Medicine"],
    hours: "Mon–Sat: 9AM–5PM",
  },
  {
    name: "Pediatrics",
    image: "/images/department-pediatrics.png",
    head: { name: "Dr. L. Chen", photo: "/images/head-general.png" },
    facilities: ["NICU/PICU", "Well-baby Clinic", "Vaccinations"],
    hours: "Daily: 10AM–8PM",
  },
  {
    name: "Oncology",
    image: "/images/department-oncology.png",
    head: { name: "Dr. N. Patel", photo: "/images/head-general.png" },
    facilities: ["Chemo Daycare", "Radiation Therapy", "Tumor Board"],
    hours: "Mon–Fri: 9AM–6PM",
  },
  {
    name: "General Medicine",
    image: "/images/department-general-medicine.png",
    head: { name: "Dr. S. Kumar", photo: "/images/head-general.png" },
    facilities: ["OPD", "Diabetes Clinic", "Preventive Health"],
    hours: "Mon–Sat: 8AM–6PM",
  },
]

function Departments() {
  return (
    <section className="section-safe-bottom">
      <h2 className="text-primary">Departments</h2>
      <p className="text-muted">
        Specialized departments collaborating to deliver integrated care for complex conditions with advanced
        diagnostics and personalized treatment plans.
      </p>
      <div className="row g-3 mt-1">
        {departments.map((d) => (
          <div className="col-md-4" key={d.name}>
            <div className="card h-100">
              <img
                src={d.image || "/placeholder.svg"}
                alt={d.name}
                className="card-img-top"
                style={{ height: 160, objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title text-primary">{d.name}</h5>
                <div className="d-flex align-items-center mb-2">
                  <img
                    src={d.head.photo || "/placeholder.svg"}
                    alt={`${d.head.name}`}
                    className="rounded me-2"
                    style={{ width: 36, height: 36, objectFit: "cover" }}
                  />
                  <small className="text-muted">Head: {d.head.name}</small>
                </div>
                <ul className="small mb-2">
                  {d.facilities.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div>
                  <small className="badge text-bg-primary">Visiting: {d.hours}</small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Departments
