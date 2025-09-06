function ImageCarousel() {
  const images = [
    "/images/carousel-1.png",
    "/images/carousel-2.png",
    "/images/carousel-3.png",
    "/images/carousel-4.png",
    "/images/carousel-5.png",
  ]
  return (
    <div id="hospitalCarousel" className="carousel slide mt-4" data-bs-ride="carousel">
      <div className="carousel-indicators">
        {images.map((_, idx) => (
          <button
            key={idx}
            type="button"
            data-bs-target="#hospitalCarousel"
            data-bs-slide-to={idx}
            className={idx === 0 ? "active" : ""}
            aria-current={idx === 0 ? "true" : "false"}
            aria-label={`Slide ${idx + 1}`}
          ></button>
        ))}
      </div>
      <div className="carousel-inner rounded-3">
        {images.map((src, idx) => (
          <div key={src} className={`carousel-item ${idx === 0 ? "active" : ""}`}>
            <img
              src={src || "/placeholder.svg"}
              className="d-block w-100"
              alt={`Hospital scene ${idx + 1}`}
              style={{ maxHeight: 420, objectFit: "cover" }}
            />
            <div className="carousel-caption d-none d-md-block">
              <h5>Unity Healthcare Center</h5>
              <p>Delivering advanced care with compassion and precision.</p>
            </div>
          </div>
        ))}
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#hospitalCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#hospitalCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  )
}

export default ImageCarousel
