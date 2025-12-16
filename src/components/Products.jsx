import "./Products.css";
import chair from "../assets/images/chair.png";
import sofa from "../assets/images/sofa.png";
import lamp from "../assets/images/lamp.png";
import table from "../assets/images/table.png";

const products = [
  { name: "Chair", img: chair, price: "$120" },
  { name: "Sofa", img: sofa, price: "$120" },
  { name: "Lamp", img: lamp, price: "$120" },
  { name: "Table", img: table, price: "$120" }
];

export default function Products() {
  return (
    <section className="products-section">
      <h2 className="section-title">Best Selling Product</h2>

      <div className="products">
        {products.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
