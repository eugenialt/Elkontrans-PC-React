import "./App.css";
import { Header } from "./components/header/header";
import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { Footer } from "./components/footer/footer";
import { AboutPage } from "./pages/AboutPage";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />}/>
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
