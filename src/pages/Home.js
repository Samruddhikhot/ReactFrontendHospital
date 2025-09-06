import Hero from "../components/Hero"
import ImageCarousel from "../components/ImageCarousel"

function Home() {
  return (
    <>
      <Hero />
      <ImageCarousel />
      <section className="mt-5 section-safe-bottom">
        <div className="row g-4">
          <div className="col-md-3">
            <div className="card h-100">
              <img src="/images/highlights-emergency.png" alt="24x7 Emergency" className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title text-primary">24×7 Emergency</h5>
                <p className="card-text">
                  Rapid-response trauma unit, ICU support, and emergency specialists on duty round the clock.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card h-100">
              <img src="/images/highlights-departments.png" alt="Specialized Departments" className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title text-primary">Specialized Departments</h5>
                <p className="card-text">
                  Expert-led units in Cardiology, Neurology, Orthopedics, Pediatrics, Oncology, and more.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card h-100">
              <img src="/images/highlights-staff.png" alt="Experienced Staff" className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title text-primary">Experienced Staff</h5>
                <p className="card-text">
                  Board-certified consultants and skilled nursing teams committed to patient-first care.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card h-100">
              <img src="/images/highlights-labs.png" alt="Modern Labs" className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title text-primary">Modern Labs</h5>
                <p className="card-text">
                  Accredited laboratories, advanced imaging, and precise diagnostics for timely treatment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
