import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section className="testimonials">
      <span className="tag">TESTIMONIALS</span>
      <h2>Our Client Reviews</h2>

      <div className="testimonial-grid">
        {["Bang Upin", "Ibuk Sukijan", "Mpok Ina"].map((name, i) => (
          <div className="testimonial-card" key={i}>
            <h4>{name}</h4>
            <p>
              “Thank you for the amazing service and premium quality furniture.”
            </p>
            <span className="stars">★★★★★</span>
          </div>
        ))}
      </div>
    </section>
  );
}
