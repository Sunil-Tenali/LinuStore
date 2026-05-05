import Stripe from 'stripe';
import '../../../envConfig.js';

const API_KEY = process.env.STRIPE_SECRET_KEYSTRIPE_SECRET_KEY;
const stripe = new Stripe(API_KEY, {
    apiVersion: "2023-10-16",
});

/**
 * POST /api/checkout
 * Creates a Stripe checkout session for the provided line items
 * @param {Request} request - Request object containing lineItems in body
 * @returns {Promise<Object>} Checkout session object with payment link
 */
export async function POST(request) {
  try {
    const { lineItems } = await request.json();

    // Create a new Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: lineItems,
      success_url: process.env.NEXT_PUBLIC_BASE_URL + '/success',
      cancel_url: process.env.NEXT_PUBLIC_BASE_URL + '/cart',
    });

    return Response.json(session);
  } catch (err) {
    console.error('Error creating checkout session:', err);
    return Response.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}