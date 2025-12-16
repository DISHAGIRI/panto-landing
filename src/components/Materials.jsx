import "./Materials.css";
import mat1 from "../assets/images/m1.jpg";
import mat2 from "../assets/images/m2.jpg";
import mat3 from "../assets/images/m3.jpg";

export default function Materials() {
  return (
    <section className="materials">
      <div className="materials-container">

        {/* LEFT TEXT */}
        <div className="materials-text">
          <span className="tag">MATERIALS</span>
          <h2>Very Serious Materials For Making Furniture</h2>
          <p>
            Because panto was very serious about designing furniture for our
            environment, using a very expensive and famous capital but at a
            relatively low price.
          </p>
          <a className="more-link">More Info →</a>
        </div>

        {/* RIGHT IMAGES */}
        <div className="materials-images">
          <img src={mat1} alt="" />
          <img src={mat2} alt="" />
          <img src={mat3} alt="" />
        </div>

      </div>
    </section>
  );
}
