import React from "react";

const servicesList = [
  "Livraison rapide et suivie",
  "Support client 24/7",
  "Retour facile sous 30 jours",
  "Produits de qualité garantie"
];

export default function Services() {
  return (
    <>
      <h3>Nos Services</h3>
      <div className="services-list">
        {servicesList.map((service, i) => (
          <div key={i} className="service-item">
            {service}
          </div>
        ))}
      </div>
    </>
  );
}
