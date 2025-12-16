import Navbar from "./components/navbar.jsx";
import Hero from "./components/hero.jsx";
import WhyUs from "./components/WhyUs.jsx";
import Products from "./components/Products.jsx";
import Experience from "./components/Experience.jsx";
import Materials from "./components/Materials.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Footer from "./components/Footer.jsx";



function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyUs />
      <Products />   {/* render only once */}
      <Experience />
      <Materials />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
