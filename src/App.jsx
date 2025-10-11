import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Common Components
import { Navigation } from "./Components/Components/Navigation";
import { Footer } from "./Components/Components/Footer";
import { Chatbot} from "./Components/Components/Chatbot";

// Farmer Components
import { FarmerLogin } from "./Components/Components/FarmerLogin";
import { FarmerDashboard } from "./Components/Components/farmer/FarmerDashboard";
import { DashboardHome } from "./Components/Components/farmer/DashboardHome";

// Wholesaler Components
import { WholesalerLogin } from "./Components/Components/WholesalerLogin";
import { WholesalerDashboard } from "./Components/Components/WholesalerDashboard";

// Public Pages
import { HomePage } from "./Components/Components/Homepage";
import { HowItWorks } from "./Components/Components/Howitworks";
import { About } from "./Components/Components/About";
import { Contact } from "./Components/Components/Contact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* 🌾 PUBLIC ROUTES (with Navigation + Footer) */}
          <Route
            path="/"
            element={
              <>
                <Navigation />
                <HomePage />
                <Footer />
              </>
            }
          />
          <Route
            path="/how-it-works"
            element={
              <>
                <Navigation />
                <HowItWorks />
                <Footer />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <Navigation />
                <About />
                <Footer />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Navigation />
                <Contact />
                <Footer />
              </>
            }
          />

          {/* 👨‍🌾 FARMER AUTH ROUTES */}
          <Route
            path="/farmer/login"
            element={
              <>
                <Navigation />
                <FarmerLogin />
                <Footer />
              </>
            }
          />
          <Route
            path="/farmer/signup"
            element={
              <>
                <Navigation />
                <FarmerLogin />
                <Footer />
              </>
            }
          />

          {/* ARMER DASHBOARD LAYOUT */}
          <Route path="/farmer/dashboard" element={<FarmerDashboard />}>
            <Route index element={<><DashboardHome /> <Footer /></>} />
            
          </Route>

          {/* 🏪 WHOLESALER ROUTES */}
          <Route
            path="/wholesaler/login"
            element={
              <>
                <Navigation />
                <WholesalerLogin />
                <Footer />
              </>
            }
          />
          <Route
            path="/wholesaler/signup"
            element={
              <>
                <Navigation />
                <WholesalerLogin />
                <Footer />
              </>
            }
          />
          <Route
            path="/wholesaler/dashboard/*"
            element={<WholesalerDashboard />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
