import Link from "next/link";

/**
 * Payment success page displayed after Stripe checkout completion
 */

export default function SuccessPage() {
  return (
    <div className="page-container">
      <h1>Success! Your payment was processed.🎉🎉🎉🎉</h1>
      <Link href={'/'}>
        <button>Continue shopping</button>
      </Link>
    </div>
  );
}