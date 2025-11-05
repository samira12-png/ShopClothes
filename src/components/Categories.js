import React from "react";

const categories = [
  {
    icon: "👗",
    title: "Vêtements Femme",
    img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=300&q=80"
  },
  {
    icon: "👔",
    title: "Vêtements Homme",
    img: "https://www.lovaix.com/images/main/vetements-homme.jpg"
  },
  {
    icon: "🧒",
    title: "Vêtements Enfant",
    img: "https://naitreetgrandir.com/documentsng/images/imagesprincipalegrande/bebe-vetements.jpg"
  },
  {
    icon: "👜",
    title: "Accessoires & Chaussures",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80"
  }
];

export default function Categories() {
  return (
    <>
      <h3>Categories</h3>
      <div className="categories-list">
        {categories.map((cat, i) => (
          <div key={i} className="category-card">
            <img src={cat.img} alt={cat.title} />
            <div className="category-info">
              <div className="icon">{cat.icon}</div>
              <strong>{cat.title}</strong>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}