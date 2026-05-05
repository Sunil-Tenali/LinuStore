import ImageBanner from "../components/ImageBanner.jsx";
import Products from "../components/products.jsx";

/**
 * Fetches all products from the Stripe API via the /api/products endpoint
 * @returns {Promise<Array>} Array of product objects with prices
 */
export async function getProducts() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const response = await fetch(baseUrl + '/api/products');
  const products = await response.json();

  return products;
}

/**
 * Home page component that displays the banner and product catalog
 * Separates planners from stickers for distinct display sections
 */
export default async function Home() {
  const products = await getProducts();

  // Separate planner and stickers for distinct display sections
  let planner = null;
  let stickers = [];

  for (let product of products) {
    if (product.name.includes("planner")) {
      planner = product;
      continue;
    }
    stickers.push(product);
  }

  return (
    <>
      <ImageBanner />
      <section>
        <Products planner={planner} stickers={stickers} />
      </section>
    </>
  );
}
