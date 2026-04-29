import FitnessPrograms from "./components/FitnessPrograms";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Trainers from "./components/Trainers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <FitnessPrograms />
      <Trainers />
      <Pricing />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
};

export default App;
