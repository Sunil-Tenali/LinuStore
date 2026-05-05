import Stripe from 'stripe';
import '../../../envConfig.js';

const API_KEY = process.env.STRIPE_SECRET_KEYSTRIPE_SECRET_KEY;
const stripe = new Stripe(API_KEY, {
    apiVersion: "2023-10-16",
});

/**
 * GET /api/products
 * Fetches all active products and their associated prices from Stripe
 * @returns {Promise<Array>} Array of product objects with nested prices
 */
export async function GET() {
  try {
    // Fetch all active products from Stripe
    const products = await stripe.products.list({ active: true });

    // Fetch all active prices
    const prices = await stripe.prices.list({ active: true });

    // Combine products with their corresponding prices
    const combinedData = products.data.map((product) => {
      const productPrices = prices.data.filter((price) => price.product === product.id);
      return {
        ...product,
        prices: productPrices.map((price) => ({
          id: price.id,
          unit_amount: price.unit_amount,
          currency: price.currency,
          recurring: price.recurring,
        })),
      };
    });

    return Response.json(combinedData);
  } catch (error) {
    console.error('Error fetching products or prices:', error);
    return Response.json({ error: 'Failed to fetch data from Stripe' }, { status: 500 });
  }
}
