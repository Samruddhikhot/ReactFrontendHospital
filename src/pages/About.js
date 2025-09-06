function About() {
  return (
    <section className="section-safe-bottom">
      <h2 className="text-primary">About Us</h2>
      <p className="text-muted">
        Unity Healthcare Center is a NABH-accredited multispecialty hospital delivering compassionate, evidence-based
        care. We are committed to clinical excellence, transparency, and continuous innovation.
      </p>

      <div className="row g-4 mt-1">
        <div className="col-md-6">
          <img className="img-fluid rounded" alt="Hospital campus" src="/images/hero.png" />
        </div>
        <div className="col-md-6">
          <h5 className="text-primary">Mission</h5>
          <p>
            Deliver world-class healthcare with empathy and integrity while leveraging cutting-edge technology and
            skilled professionals.
          </p>

          <h5 className="text-primary">Vision</h5>
          <p>
            To be the most trusted healthcare partner, empowering healthier communities through accessible, high-quality
            services.
          </p>

          <h5 className="text-primary">Certifications</h5>
          <ul className="mb-3">
            <li>NABH Accredited Hospital</li>
            <li>ISO 9001:2015 Quality Management Systems</li>
            <li>CAP Accredited Laboratory Services</li>
          </ul>

          <div className="d-flex align-items-center p-3 border rounded">
            <img
              src="/images/director.png"
              alt="Hospital Director"
              className="rounded me-3"
              style={{ width: 72, height: 72, objectFit: "cover" }}
            />
            <div>
              <div className="fw-semibold">Leadership Message</div>
              <small className="text-muted">
                “Our patients are at the heart of everything we do. We strive to deliver care with compassion and
                excellence.” — Medical Director
              </small>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h5 className="text-primary">Service Timeline</h5>
        <ul className="list-unstyled">
          <li className="mb-2">
            <strong>2005:</strong> Founded with 120 beds and core specialties
          </li>
          <li className="mb-2">
            <strong>2012:</strong> Expanded Cardiology and Oncology programs
          </li>
          <li className="mb-2">
            <strong>2018:</strong> Introduced robotic-assisted surgeries
          </li>
          <li className="mb-0">
            <strong>2024:</strong> Achieved 1,000,000+ patient milestones and digital patient portals
          </li>
        </ul>
      </div>
    </section>
  )
}

export default About
