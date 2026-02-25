import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductShowcase from "../components/ProductShowcase";
import HelpStudent from "../components/HelpStudent";
import ProductDetails from "../components/ProductDetails";
import VideoSection from "../components/VideoSection";
import Projects from "../components/Projects";
import Feedback from "../components/Feedback";
import Footer from "../components/Footer";
import "../styles/global.css";

const Index = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
        <HelpStudent />
        <ProductDetails />
        <VideoSection />
        <Projects />
        <Feedback />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
