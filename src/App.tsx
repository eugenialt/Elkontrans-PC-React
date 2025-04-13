import "./App.css";
import { Header } from "./components/header/header";
import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { Footer } from "./components/footer/footer";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { CalculatorPage } from "./pages/CalculatorPage";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />}/>
          <Route path="/contact" element={<ContactPage />}/>
          <Route path="/calculator" element={<CalculatorPage />}/>
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
