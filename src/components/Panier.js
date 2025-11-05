import React from "react";
import { useShop } from "../context/ShopContext";
import { Link } from "react-router-dom";

export default function Panier() {
  const { state, dispatch } = useShop();

  const removeFromCart = (index) => {
    dispatch({ type: "REMOVE_FROM_CART", index });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  return (
    <div className="page-content panier-page">
      <h3>Panier</h3>
      {state.cart.length === 0 ? (
        <p>Votre panier est vide. <Link to="/">Retour à l'accueil</Link></p>
      ) : (
        <>
          <ul className="cart-list">
            {state.cart.map((item, i) => (
              <li key={i} className="cart-item">
                <img src={item.image} alt={item.title} width={50} />
                <span>{item.title} - ${item.price}</span>
                <button onClick={() => removeFromCart(i)} className="btn-danger">Supprimer</button>
              </li>
            ))}
          </ul>
          <button onClick={clearCart} className="btn-danger">Vider le panier</button>
        </>
      )}
    </div>
  );
}