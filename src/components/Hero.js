function Hero() {
  return (
    <section
      className="hero rounded-3"
      style={{
        backgroundImage: "url('/images/hero.png')",
      }}
    >
      <div className="hero-overlay rounded-3"></div>
      <div className="container hero-content">
        <div className="row align-items-center">
          <div className="col-md-6 d-flex align-items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Unity Healthcare Center logo"
              className="rounded"
              style={{ width: 84, height: 84, objectFit: "cover" }}
            />
            <div>
              <h1 className="h3 mb-1 text-primary">Unity Healthcare Center</h1>
              <p className="mb-0 text-muted">
                Compassionate care, advanced medicine. Your health is our first priority with 24/7 emergency support and
                expert specialists across departments.
              </p>
            </div>
          </div>
          <div className="col-md-6 text-md-end mt-3 mt-md-0">
            <div className="d-inline-block bg-white p-3 rounded border">
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <span className="badge text-bg-primary">NABH Accredited</span>
                </div>
                <div>
                  <div className="fw-semibold">Multispecialty Excellence</div>
                  <small className="text-muted">500+ beds • 150+ doctors • 1M+ patients served</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
