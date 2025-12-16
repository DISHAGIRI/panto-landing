import "./Experience.css";

export default function Experience() {
  return (
    <section className="experience">
      <div className="experience-container">
        <div className="experience-image">
          <img src="/src/assets/images/experience.jpg" alt="experience" />
        </div>

        <div className="experience-content">
          <span className="tag">EXPERIENCES</span>
          <h2>We Provide You The Best Experience</h2>
          <p>
            You don’t have to worry about the result because all of these
            interiors are made by people who are professionals in their fields
            with an elegant and luxurious style and with premium quality
            materials.
          </p>

          <a className="more-link">More Info →</a>
        </div>
      </div>
    </section>
  );
}
