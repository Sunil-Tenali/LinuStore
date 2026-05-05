'use client';

import { createContext, useContext, useState } from "react";

const ProductContext = createContext();

/**
 * ProductsProvider component that manages shopping cart state
 * Provides cart data and increment handler to all child components
 */
export default function ProductsProvider(props) {
  const { children } = props;
  const [cart, setCart] = useState({});

  /**
   * Handles adding or updating items in the cart
   * @param {string} price_id - Stripe price ID for the product
   * @param {number} num - Quantity to add/set
   * @param {Object} data - Product data (name, description, prices, etc.)
   * @param {boolean} Increment - If true, sets quantity to num; if false, adds num to existing
   */
  function handleIncrement(price_id, num, data, Increment = false) {
    const newCart = { ...cart };

    if (price_id in cart) {
      // Update existing item
      newCart[price_id] = {
        ...data,
        quantity: Increment ? num : cart[price_id].quantity + num,
      };
    } else {
      // Add new item
      newCart[price_id] = {
        ...data,
        quantity: num,
      };
    }

    // Remove item if quantity <= 0
    if (parseInt(newCart[price_id].quantity) <= 0) {
      delete newCart[price_id];
    }

    setCart(newCart);
  }

  const value = {
    cart,
    handleIncrement,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

/**
 * Hook to access product context from any child component
 * @returns {Object} { cart, handleIncrement }
 */
export const useProducts = () => useContext(ProductContext);