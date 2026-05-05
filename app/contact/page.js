/**
 * Contact page component
 * Provides a form for users to submit contact inquiries
 */
export default function ContactPage() {
  return (
    <>
      <div className="contact-container">
        <h1>Contact Me</h1>
        <p>
          For any queries, suggestions, or just to say hi, feel free to reach out to me through the
          following channels:
        </p>
        <div className="email-input">
          <p>
            <strong>Your Name</strong>
          </p>
          <input type="text" placeholder="Your Name" />

          <p>
            <strong>Your Email</strong>
          </p>
          <input type="email" placeholder="Your Email" />

          <p>
            <strong>Your Phone Number</strong>
          </p>
          <input type="number" placeholder="Your Phone Number" />

          <p>
            <strong>Your Message</strong>
          </p>
          <textarea placeholder="Your Message"></textarea>

          <button>Submit</button>
        </div>
      </div>
    </>
  );
}
