export default function Privacy() {
  return (
    <div
      className="legal-page"
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "40px 20px",
        lineHeight: "1.6",
      }}
    >
      <h1>Privacy Policy</h1>
      <p>
        <em>Last Updated: December 1, 2026</em>
      </p>

      <h2>1. Pilot Program Notice</h2>
      <p>
        LEQVOR is currently in a limited, free pilot phase. We are gathering
        feedback to improve the service. No payments are processed during this
        phase.
      </p>

      <h2>2. Information We Collect</h2>
      <ul>
        <li>
          <strong>Account Information:</strong> Your email address and basic
          profile metadata to create your account.
        </li>
        <li>
          <strong>Vault Data:</strong> You may upload records, documents, and
          continuity instructions. This data is encrypted on your device before
          transmission.
        </li>
      </ul>

      <h2>3. Data Security</h2>
      <p>
        LEQVOR is built with a "private by design" architecture. Your vault
        contents are encrypted locally on your device using your unique vault
        secret before they are ever sent to our servers. We do not have access
        to your unencrypted data.
      </p>

      <h2>4. Data Retention and Deletion</h2>
      <p>
        You retain full ownership of your data. You may request the immediate
        and permanent deletion of your account and all associated data at any
        time by emailing shounakzade@gmail.com.
      </p>

      <a
        href="/"
        style={{
          marginTop: "40px",
          display: "inline-block",
          textDecoration: "none",
          color: "var(--accent)",
        }}
      >
        ← Back to Home
      </a>
    </div>
  );
}
