import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutTeamSection from "./About_Team";
import AboutUs from "./AboutUs";
import ServicesSection from "./ServicesSection";
import FilmProduction from "./pages/FilmProduction";
import Branding from "./pages/Branding";
import ArtCuration from "./pages/ArtCuration";
import Portfolio from "./Portfolio";
import ContactPage from "./ContactPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* 🏠 Home Page */}
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <AboutTeamSection />
              <AboutUs />
              <ServicesSection />
              <Portfolio />
              <ContactPage />
            </>
          }
        />

        {/* 🎬 Service Pages */}
        <Route path="/filmproduction" element={<FilmProduction />} />
        <Route path="/branding" element={<Branding />} />
        <Route path="/artcuration" element={<ArtCuration />} />
      </Routes>
    </>
  );
}

export default App;
