import Hero from "./components/Hero";
import Areas from "./components/Areas";
import Diferenciais from "./components/Diferenciais";
import Depoimentos from "./components/Depoimentos";
import Sobre from "./components/Sobre";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0A" }}>
      <Hero />
      <Areas />
      <Diferenciais />
      <Depoimentos />
      <Sobre />
      <CTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
