'use client';

import Link from "next/link";
import { useEffect } from "react";

/**
 * Error boundary component that displays when an error occurs during rendering
 */
export default function Error(props) {
  const { error, reset } = props;

  useEffect(() => {
    // Log error for debugging purposes
    console.error('Page error:', error);
  }, [error]);

  return (
    <div className="page-container">
      <h1>Something Went Wrong</h1>
      <div>
        <Link href={'/'}>
          <button>Home</button>
        </Link>
        <button onClick={reset}>Try Again</button>
      </div>
    </div>
  );
}