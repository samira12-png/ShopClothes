import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext";
import Navbar from "./components/Navbar";
import AccueilPage from "./components/AccueilPage";
import Panier from "./components/Panier";
import "./styles.css";

export default function App() {
  return (
    <ShopProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <Routes>
            <Route path="/" element={<AccueilPage />} />
            <Route path="/panier" element={<Panier />} />
          </Routes>
          <footer className="footer">
            © 2025 Nom de la Boutique. Tous droits réservés.
          </footer>
        </div>
      </Router>
    </ShopProvider>
  );
}