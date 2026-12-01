export default function Terms() {
  return (
    <div
      className="legal-page"
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "40px 20px",
        lineHeight: "1.6",
        color: "#e5e5e5",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
        Terms and Conditions
      </h1>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Responsible disclosure
      </h2>
      <h3
        style={{ fontSize: "1.2rem", marginTop: "20px", marginBottom: "10px" }}
      >
        Purpose and operator contact
      </h3>
      <p>
        LEQVOR, offered under the LENVOR brand, is a developing
        information-organizing and continuity service. These interim terms
        explain permitted use and current limitations. Contact
        kalambeshounak@gmail.com for questions. Final legal-operator details and
        reviewed terms remain pending. These terms do not claim to resolve every
        applicable legal requirement.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Beta access
      </h2>
      <p>
        Use the beta only if you are at least 18 and authorized to provide the
        information involved. Features may change, be unavailable or contain
        errors. Keep independent copies and use sample or non-sensitive data
        while testing. The beta is not a substitute for a reliable backup or
        emergency service.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Your information and account
      </h2>
      <p>
        You retain your rights in your content. You authorize the limited
        technical processing needed to store and deliver it through the service
        as described in the Privacy Notice. Keep account credentials and
        recovery secrets secure, supply accurate account information and report
        suspected unauthorized access. Do not share your passwords or recovery
        phrase with support.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Recovery and access limitations
      </h2>
      <p>
        Loss of all usable vault secrets may make encrypted content
        unrecoverable. Account password reset is separate from vault recovery.
        Listing a person or beneficiary does not create access, inheritance
        rights or legal authority. Sharing and revocation must be explicitly
        supported and verified; revocation cannot erase information a recipient
        has already copied. Disabled or preview controls are not functioning
        security services.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        No professional advice
      </h2>
      <p>
        Records, family instructions, insurance details and completion
        indicators are organizational aids. They are not legal, tax, investment,
        insurance or medical advice, a valid will, an insurance claim
        determination, or a guarantee of entitlement or protection. Use
        qualified professionals and the relevant institution’s processes where
        needed.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Acceptable use
      </h2>
      <p>
        Do not upload unlawful material, infringe others’ rights, impersonate
        someone, distribute malware, bypass access controls or probe other
        users’ data. Report suspected vulnerabilities without accessing or
        exposing private information. Testing beyond your own authorized data
        requires separate permission.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Service limits and rights
      </h2>
      <p>
        No guarantee of uninterrupted availability, complete recovery or fitness
        for a particular purpose is made for this beta. These statements do not
        exclude mandatory consumer rights or any duty or liability that cannot
        lawfully be excluded. No blanket liability waiver, arbitration
        requirement or governing-law selection is introduced by these interim
        terms.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Leaving the service
      </h2>
      <p>
        You may stop using LEQVOR and request account deletion through the
        privacy contact. Preserve an independent copy of information you need
        first. Deletion and retention limitations are described in the Privacy
        Notice. Access may be restricted when reasonably necessary to address
        abuse or security risks; this does not give permission to use content
        for unrelated purposes.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Updates and charges
      </h2>
      <p>
        These terms do not introduce a payment obligation. Any future paid
        service requires separately disclosed pricing and applicable terms.
        Material changes to these terms will be identified by date and
        communicated or presented for acceptance where required; merely
        publishing an interim notice does not establish consent to unrelated
        processing.
      </p>

      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "8px",
        }}
      >
        <h3
          style={{ fontSize: "1.2rem", marginTop: "0", marginBottom: "10px" }}
        >
          Contact and provider notices
        </h3>
        <p>
          Email the LEQVOR privacy contact. Include your request and account
          email only; do not send vault secrets or private documents.
        </p>
        <ul style={{ listStyleType: "none", padding: 0, marginTop: "15px" }}>
          <li style={{ marginBottom: "8px" }}>
            <a
              href="https://supabase.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#8b5cf6", textDecoration: "none" }}
            >
              Supabase Privacy Notice
            </a>
          </li>
          <li style={{ marginBottom: "8px" }}>
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#8b5cf6", textDecoration: "none" }}
            >
              Vercel Privacy Notice
            </a>
          </li>
          <li style={{ marginBottom: "8px" }}>
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#8b5cf6", textDecoration: "none" }}
            >
              Google Privacy Policy
            </a>
          </li>
        </ul>
      </div>

      <a
        href="/"
        style={{
          marginTop: "40px",
          display: "inline-block",
          textDecoration: "none",
          color: "#8b5cf6",
        }}
      >
        ← Back to Home
      </a>
    </div>
  );
}
