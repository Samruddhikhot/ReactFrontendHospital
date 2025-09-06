function Footer({ footerRef }) {
  return (
    <footer className="footer mt-5 pt-5 pb-0">
      <div className="container" id="contact" ref={footerRef}>
        <div className="row g-4">
          {/* Left: Logo + About + Social */}
          <div className="col-md-4">
            <div className="d-flex align-items-center mb-3">
              <img
                src="/images/logo.png"
                alt="Unity Healthcare Center logo"
                style={{ width: 40, height: 40, borderRadius: 4, objectFit: "cover" }}
              />
              <h5 className="mb-0 ms-2">Unity HealthCare Center</h5>
            </div>
            <p className="small">
              Your trusted healthcare partner providing comprehensive medical services with compassion and excellence.
              We are committed to delivering the highest quality healthcare to our community.
            </p>
            <div className="d-flex align-items-center gap-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <img src="/images/social-facebook.png" alt="Facebook" width="20" height="20" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <img src="/images/social-twitter.png" alt="Twitter" width="20" height="20" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <img src="/images/social-instagram.png" alt="Instagram" width="20" height="20" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <img src="/images/social-linkedin.png" alt="LinkedIn" width="20" height="20" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                <img src="/images/social-youtube.png" alt="YouTube" width="20" height="20" />
              </a>
            </div>
          </div>

          {/* Middle: Contact Information */}
          <div className="col-md-4">
            <h6 className="text-uppercase">Contact Information</h6>
            <ul className="list-unstyled small mb-3">
              <li>
                <strong>Main Campus</strong>
              </li>
              <li>123 Healthcare Avenue</li>
              <li>Medical District, MD 12345</li>
              <li>United States</li>
            </ul>
            <ul className="list-unstyled small">
              <li>
                <strong>Emergency:</strong> (555) 911-HELP
              </li>
              <li>
                <strong>General:</strong> (555) 123-4567
              </li>
              <li>
                <strong>Appointments:</strong> (555) 123-APPT
              </li>
            </ul>
            <ul className="list-unstyled small">
              <li>
                <strong>Emails:</strong>
              </li>
              <li>info@medicarehospital.com</li>
              <li>appointments@medicarehospital.com</li>
              <li>emergency@medicarehospital.com</li>
            </ul>
            <ul className="list-unstyled small">
              <li>
                <strong>Fax:</strong> (555) 123-4568
              </li>
              <li>
                <strong>Website:</strong> www.unityhealthcarecenter.com
              </li>
            </ul>
          </div>

          {/* Right: Quick Links + Hours + Emergency Box */}
          <div className="col-md-4">
            <h6 className="text-uppercase">Quick Links</h6>
            <div className="row">
              <div className="col-6">
                <ul className="list-unstyled small">
                  <li>
                    <a className="text-white" href="/services">
                      Emergency Services
                    </a>
                  </li>
                  <li>
                    <a className="text-white" href="/login">
                      Patient Portal
                    </a>
                  </li>
                  <li>
                    <a className="text-white" href="#">
                      Medical Records
                    </a>
                  </li>
                  <li>
                    <a className="text-white" href="#">
                      Insurance
                    </a>
                  </li>
                  <li>
                    <a className="text-white" href="/departments">
                      Find a Doctor
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-6">
                <ul className="list-unstyled small">
                  <li>
                    <a className="text-white" href="#">
                      Careers
                    </a>
                  </li>
                  <li>
                    <a className="text-white" href="#">
                      News & Events
                    </a>
                  </li>
                  <li>
                    <a className="text-white" href="/about-us">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a className="text-white" href="#">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a className="text-white" href="#">
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <h6 className="text-uppercase mt-3">Hospital Hours</h6>
            <ul className="list-unstyled small mb-3">
              <li>Emergency: 24/7</li>
              <li>Outpatient: Mon–Fri 8AM–6PM</li>
              <li>Visiting Hours: Daily 10AM–8PM</li>
              <li>Lab Services: Mon–Sat 7AM–7PM</li>
              <li>Pharmacy: Daily 8AM–10PM</li>
            </ul>

            <div className="p-3 rounded border" style={{ background: "#3a0f12", borderColor: "#dc3545" }}>
              <div className="fw-semibold text-danger">Medical Emergency?</div>
              <small className="text-white d-block mb-2">Call 911 or visit our Emergency Department</small>
              <a className="btn btn-danger btn-sm" href="tel:911">
                Call 911
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-top mt-4 py-3 d-flex flex-column flex-md-row justify-content-between align-items-center">
          <small>
            © 2024 Unity HealthCare Center. All rights reserved. | Accredited by Joint Commission on Healthcare
            Excellence
          </small>
          <div className="mt-2 mt-md-0">
            <a className="text-white me-3" href="#">
              Privacy Policy
            </a>
            <a className="text-white me-3" href="#">
              Terms of Service
            </a>
            <a className="text-white me-3" href="#">
              HIPAA Notice
            </a>
            <a className="text-white" href="#">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
