import Hero from "./components/Hero";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Categories from "./components/Categories";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div
      className="antialiased"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <Hero />
      <About />
      <Timeline />
      <Categories />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
