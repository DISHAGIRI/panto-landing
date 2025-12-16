import "./WhyUs.css";

export default function WhyUs() {
  return (
    <section className="whyus">
      <h2 className="whyus-title">Why Choosing Us</h2>

      <div className="whyus-points">
        <div className="whyus-card">
          <h4>Luxury facilities</h4>
          <p>
            The advantage of hiring a workspace with us is that gives you
            comfortable service.
          </p>
        </div>

        <div className="whyus-card">
          <h4>Affordable price</h4>
          <p>
            You can get a workspace of the highest quality at an affordable
            price.
          </p>
        </div>

        <div className="whyus-card">
          <h4>Many Choices</h4>
          <p>
            We provide many unique workspace choices so that you can choose
            easily.
          </p>
        </div>
      </div>
    </section>
  );
}
