'use client';

import Link from "next/link";
import { useProducts } from "@/context/ProductContext.jsx";

/**
 * Shopping cart button component that displays the total number of items in cart
 * Shows a badge with count when items are present (max display is '9+')
 */
export default function Cart() {
  const { cart } = useProducts();

  // Calculate total number of items across all products
  const numItems = Object.keys(cart).reduce((acc, curr) => {
    const quantity = cart[curr].quantity;
    return acc + quantity;
  }, 0);

  // Display '9+' for counts over 9 to maintain UI consistency
  const displayNum = numItems > 9 ? '9+' : numItems;

  return (
    <div>
      <Link className="unstyled-button" href={'/cart'}>
        <i className="fa-solid fa-cart-shopping"></i>
        {numItems > 0 && (
          <div className="cart-num">
            <p>{displayNum}</p>
          </div>
        )}
      </Link>
    </div>
  );
}