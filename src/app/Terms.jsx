export default function Terms() {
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
      <h1>Terms of Use</h1>
      <p>
        <em>Last Updated: December 1, 2026</em>
      </p>

      <h2>1. Free Pilot Status</h2>
      <p>
        LEQVOR is currently provided as a free, experimental pilot. We reserve
        the right to modify, suspend, or discontinue any part of the Service at
        any time without notice.
      </p>

      <h2>2. User Responsibilities</h2>
      <p>
        You are solely responsible for maintaining the confidentiality of your
        account credentials, vault password, and 24-word recovery secret.
      </p>

      <h2>3. Account Termination and Deletion</h2>
      <p>
        You may request the immediate deletion of your account and all
        associated data by emailing shounakzade@gmail.com.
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
