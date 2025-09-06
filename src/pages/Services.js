const services = [
  {
    key: "Diagnostics",
    img: "/images/diagnostics.png",
    text: "Comprehensive lab panels, pathology, and advanced imaging.",
  },
  {
    key: "Surgery",
    img: "/images/surgery.png",
    text: "Minimally invasive and robotic-assisted procedures across specialties.",
  },
  {
    key: "Emergency",
    img: "/images/emergency.png",
    text: "24/7 emergency response with rapid triage and trauma care.",
  },
  {
    key: "Radiology",
    img: "/images/radiology.png",
    text: "MRI, CT, Ultrasound, X-ray with subspecialty radiologists.",
  },
  {
    key: "Pharmacy",
    img: "/images/pharmacy.png",
    text: "In-house pharmacy with counseling and home-delivery support.",
  },
  {
    key: "Telemedicine",
    img: "/images/telemedicine.png",
    text: "Virtual consults, e-prescriptions, and digital follow-ups.",
  },
]

function Services() {
  return (
    <section className="section-safe-bottom">
      <h2 className="text-primary">Services</h2>
      <p className="text-muted">
        Patient-centered services across primary, specialty, and critical care with dedicated pathways and
        multidisciplinary teams.
      </p>
      <div className="row g-4 mt-2">
        {services.map((s) => (
          <div className="col-md-4" key={s.key}>
            <div className="card h-100">
              <img
                alt={s.key}
                src={s.img || "/placeholder.svg"}
                className="card-img-top"
                style={{ maxHeight: 180, objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title text-primary">{s.key}</h5>
                <p className="card-text">{s.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
