import React from "react";
import Services from "./Services";
import Categories from "./Categories";
import Produits from "./Produits";
import Contact from "./Contact";

export default function AccueilPage() {
  return (
    <main>
      <section id="accueil" className="accueil">
        <div className="hero">
          <h2>Bienvenue dans notre Boutique</h2>
          <p>Découvrez notre sélection exclusive de vêtements tendance et de gadgets électroniques au meilleur prix.</p>
          <div>
            <a href="#produits" className="btn-primary">Voir les produits</a>
            <a href="#contact" className="btn-secondary">Contact</a>
          </div>
        </div>
      </section>

      <section id="services" className="page-content">
        <Services />
      </section>

      <section id="categories" className="categories-section">
        <Categories />
      </section>

      <section id="produits" className="produits-section">
        <Produits />
      </section>

      <section id="contact" className="page-content">
        <Contact />
      </section>
    </main>
  );
}