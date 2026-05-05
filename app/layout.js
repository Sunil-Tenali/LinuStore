import "./globals.css";
import "./fanta.css";
import Head from "./head";
import Link from "next/link";
import Cart from "../components/Cart.jsx";
import EmailInput from "../components/EmailInput.jsx";
import ProductsProvider from "@/context/ProductContext";

export const metadata = {
  title: "Linustore",
  description: "We sell Cool stuff....",
};

/**
 * Header component with navigation and cart display
 */
const header = (
  <header>
    <div className="header-context">
      <Link href={'/'}>
        <h1>LinuStore</h1>
      </Link>
      <h5 className="mid-text">Click. Shop. Smile.</h5>
      <Cart />
    </div>
  </header>
);

/**
 * Footer component with links, email signup, and social media
 */
const footer = (
  <footer>
    <div className="email-container">
      <h5>Get a sneak peak at new addition to the store, special offers, and so much more.....</h5>
      <EmailInput />
    </div>

    <div className="links-container">
      <div>
        <h3>Sunil-Tenali</h3>
        <Link href={'https://sunil-varma-portfolio.netlify.app/'} target="_blank">
          Sunil-Tenali portfolio
        </Link>
        <Link href={'https://github.com/Sunil-Tenali'} target="_blank">
          Sunil-Tenali github
        </Link>
      </div>

      <div>
        <h3>Linustore</h3>
        <Link href={'/'}> Home</Link>
        <Link href={'/cart'} target="_blank">
          Cart
        </Link>
      </div>

      <div>
        <h3>Support</h3>
        <Link href={'/contact'} target="_blank">
          Contact
        </Link>
        <Link href={'/faq'} target="_blank">
          FAQ's
        </Link>
      </div>
    </div>

    <div className="socials">
      <p>
        © <a href="https://sunil-varma-portfolio.netlify.app/" target="_blank">Sunil-Tenali</a>
      </p>
      <div className="social-links">
        <Link href={'https://github.com/Sunil-Tenali'} target="_blank">
          <i className="fa-brands fa-github"></i>
        </Link>
        <Link href={'https://www.youtube.com'} target="_blank">
          <i className="fa-brands fa-youtube"></i>
        </Link>
        <Link href={'https://www.linkedin.com/in/sunil-varma-tenali'} target="_blank">
          <i className="fa-brands fa-linkedin"></i>
        </Link>
      </div>
    </div>
  </footer>
);

/**
 * Root layout component that wraps the entire application
 * Provides ProductContext to all child components
 */
export default function RootLayout({ children }) {
  return (
    <ProductsProvider>
      <html lang="en">
        <Head />
        <body>
          <div id="portal" />
          <div id="app">
            {header}
            <main>
              {children}
            </main>
            <div className="hr" />
            {footer}
          </div>
        </body>
      </html>
    </ProductsProvider>
  );
}
