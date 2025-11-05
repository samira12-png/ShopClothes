import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function Navbar() {
  const { state } = useShop();
  const location = useLocation();

  // Scroll vers section avec id
  const handleScroll = (e, id) => {
    if (location.pathname === "/") {
      e.preventDefault();
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="navbar">
      <div className="logo"><strong>MyShop</strong></div>
      <ul>
        <li><a href="#accueil" onClick={e => handleScroll(e, "accueil")}>Accueil</a></li>
        <li><a href="#services" onClick={e => handleScroll(e, "services")}>Services</a></li>
        <li><a href="#categories" onClick={e => handleScroll(e, "categories")}>Categories</a></li>
        <li><a href="#contact" onClick={e => handleScroll(e, "contact")}>Contact</a></li>
        <li>
          <Link to="/panier" className="panier-link">
            Panier 🛒 ({state.cart.length})
          </Link>
        </li>
      </ul>
    </nav>
  );
}