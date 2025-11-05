import React, { useState } from "react";
import { useShop } from "../context/ShopContext";

const produitsData = [
  {
    id: 1,
    category: "Vêtements Femme",
    image: "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=400&q=80",
    title: "Chemise élégante marron",
    price: 20,
    description: "Chemise chic marron pour homme"
  },
  {
    id: 2,
    category: "Vêtements Femme",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80",
    title: "Robe bordeaux",
    price: 25,
    description: "Robe élégante pour femme"
  },
  {
    id: 3,
    category: "Vêtements Enfant",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80",
    title: "Pull enfant rose",
    price: 18,
    description: "Pull confortable pour enfant"
  },
  {
    id: 4,
    category: "Accessoires & Chaussures",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    title: "Chaussures marron foncé",
    price: 30,
    description: "Chaussures à la mode"
  },
  {
    id: 5,
    category: "Accessoires & Chaussures",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=400&q=80",
    title: "Sac à main vintage",
    price: 45,
    description: "Sac tendance pour toutes occasions"
  },
  {
    id: 6,
    category: "Accessoires & Chaussures",
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=400&q=80",
    title: "Chapeau d'été",
    price: 15,
    description: "Chapeau léger et frais"
  },
  
  {
    id: 10,
    category: "Vêtements Enfant",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    title: "T-shirt sport enfant",
    price: 12,
    description: "T-shirt confortable et respirant"
  },
  {
    id: 11,
    category: "Accessoires & Chaussures",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    title: "Basket blanche mode",
    price: 55,
    description: "Sneakers stylées et confortables"
  },
  {
    id: 12,
    category: "Accessoires & Chaussures",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=80",
    title: "Écharpe en laine",
    price: 22,
    description: "Écharpe chaude et douce"
  }
];

const categories = [
  "Toutes catégories",
  "Vêtements Femme",
  "Vêtements Homme",
  "Vêtements Enfant",
  "Accessoires & Chaussures"
];

export default function Produits() {
  const { dispatch } = useShop();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toutes catégories");

  const addToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", product });
  };

  const filteredProduits = produitsData.filter(prod => {
    const matchesSearch = prod.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Toutes catégories" || prod.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <h3>Produits</h3>

      <div className="filters-container">
        <input
          type="search"
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Recherche de produit"
          className="search-input"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label="Filtrer par catégorie"
          className="category-select"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="produits-list">
        {filteredProduits.length ? (
          filteredProduits.map(prod => (
            <div key={prod.id} className="produit-card">
              <img src={prod.image} alt={prod.title} />
              <h4>{prod.title}</h4>
              <p><strong>${prod.price}</strong></p>
              <p>{prod.description}</p>
              <button onClick={() => addToCart(prod)} className="btn-primary">
                Ajouter au panier
              </button>
            </div>
          ))
        ) : (
          <p>Aucun produit trouvé.</p>
        )}
      </div>
    </>
  );
}