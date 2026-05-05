import Link from "next/link";

/**
 * 404 Not Found page displayed when a route does not exist
 */
export default function NotFound() {
  return (
    <div className="page-container">
      <h1>Page Not Found</h1>
      <Link href={'/'}>
        <button>Go Home</button>
      </Link>
    </div>
  );
}