'use client';

/**
 * Email input component for newsletter signup
 * Note: Currently non-functional - submit handler not implemented
 */
export default function EmailInput() {
  return (
    <div className="sign-up">
      <input placeholder="Enter your email..." />
      <button className="button-card">Sign Up</button>
    </div>
  );
}