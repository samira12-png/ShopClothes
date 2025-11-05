import React, { createContext, useReducer, useContext } from "react";

const ShopContext = createContext();

const initialState = {
  cart: []
};

function reducer(state, action) {
  switch(action.type) {
    case "ADD_TO_CART":
      return {
        ...state,
        cart: [...state.cart, action.product]
      };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((_, index) => index !== action.index)
      };
    case "CLEAR_CART":
      return {
        ...state,
        cart: []
      };
    default:
      return state;
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <ShopContext.Provider value={{ state, dispatch }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}