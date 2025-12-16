import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyUs from "./components/WhyUs";
import Products from "./components/Products";
import Experience from "./components/Experience";
import Materials from "./components/Materials";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyUs />
      <Products />     {/* ✅ ONLY ONCE */}
      <Experience />
      <Materials />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
