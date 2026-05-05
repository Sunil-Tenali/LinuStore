'use client';

import { useProducts } from "@/context/ProductContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

/**
 * Shopping cart page component
 * Displays cart items with quantities and provides checkout functionality
 */
export default function CartPage() {
  const { cart, handleIncrement } = useProducts();
  const router = useRouter();

  // Calculate total price across all cart items
  const totalPrice = Object.keys(cart).reduce((acc, curr) => {
    const price = cart[curr].prices[0].unit_amount;
    const quantity = cart[curr].quantity;
    return acc + price * quantity;
  }, 0);

  /**
   * Handles checkout by creating a Stripe session and redirecting to payment page
   */
  async function handleCheckout() {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      const lineItems = Object.keys(cart).map((item) => ({
        price: item,
        quantity: cart[item].quantity,
      }));

      const response = await fetch(baseUrl + '/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ lineItems }),
      });

      const data = await response.json();
      if (response.ok) {
        // Redirect to Stripe checkout page
        router.push(data.url);
      }
    } catch (err) {
      console.error('Error during checkout:', err.message);
    }
  }

  return (
    <section className="cart-section">
      <div className="total-price">
        <h2>Your Cart</h2>
        <p>
          <strong>Your Total:</strong> ₹ {totalPrice / 100}
        </p>
      </div>

      {/* Show empty cart message */}
      {Object.keys(cart).length === 0 && <h3>Your cart is empty</h3>}

      {/* Display cart items */}
      <div className="cart-container">
        {Object.keys(cart).map((item, itemIndex) => {
          const itemData = cart[item];
          const quantity = itemData.quantity;
          // Determine image filename based on product type
          const imgName = itemData.name.includes('planner')
            ? 'planner'
            : itemData.name.replaceAll(' ', '_');
          const imgUrl = `med_res/${imgName}.jpeg`;

          return (
            <div key={itemIndex} className="cart-item">
              <img src={imgUrl} alt={itemData.name} />
              <div className="cart-item-info">
                <h3>{itemData.name}</h3>
                <p>
                  {itemData.description.slice(0, 100)}
                  {itemData.description.length > 100 ? '...' : ''}
                </p>
                <h4>
                  <span>₹ </span>
                  {itemData.prices[0].unit_amount / 100}
                </h4>
                <div className="quantity-container">
                  <p>
                    <strong>Quantity:</strong>
                  </p>
                  <input
                    type="number"
                    value={quantity}
                    placeholder="1"
                    onChange={(e) => {
                      const value = e.target.value;
                      handleIncrement(itemData.default_price, value, itemData, true);
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Checkout actions */}
      <div className="checkout-container">
        <Link href={'/'}>
          <button>← Continue shopping</button>
        </Link>
        <button onClick={handleCheckout}>Checkout →</button>
      </div>
    </section>
  );
}
