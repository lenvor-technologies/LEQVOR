export default function Privacy() {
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
        Privacy Policy
      </h1>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Responsible disclosure
      </h2>
      <h3
        style={{ fontSize: "1.2rem", marginTop: "20px", marginBottom: "10px" }}
      >
        Scope and contact
      </h3>
      <p>
        This notice describes the current LEQVOR application at
        leqvor.vercel.app, offered under the LENVOR brand. Privacy, access,
        correction, deletion and complaint requests can be sent to
        kalambeshounak@gmail.com, our temporary contact. Final legal-operator
        details and the reviewed policy are still being prepared. This notice is
        not a certification of legal compliance.
      </p>

      <h3
        style={{ fontSize: "1.2rem", marginTop: "20px", marginBottom: "10px" }}
      >
        Before you use the beta
      </h3>
      <p>
        LEQVOR remains under development. Independent security review, hosted
        recovery and backup acceptance, and some access features are unfinished.
        Use sample or non-sensitive information during this beta, keep
        independent copies, and do not use it as your only store of essential
        documents.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Account and operational information
      </h2>
      <p>
        Account email, a supplied profile name, authentication credentials or
        verification factors, account identifiers, session information and
        security events are processed to create and authenticate accounts,
        deliver service emails, maintain the service and prevent abuse.
        Infrastructure providers may process IP addresses, browser or device
        information, request timestamps and diagnostic logs. These operational
        details are not hidden by vault encryption.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Vault information and encryption boundaries
      </h2>
      <p>
        The V5 client encrypts record titles, notes, instructions, relationship
        details, filenames and file contents before upload. The service stores
        ciphertext, wrapped keys, opaque identifiers, sizes, versions and
        timestamps. Older records may contain plaintext metadata until migrated.
        Encryption does not hide all metadata, protect a compromised device, or
        prevent someone who receives plaintext from retaining it. Do not send
        passwords, recovery phrases, keys or private documents in support email.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Why information is used
      </h2>
      <p>
        Information is used to authenticate users, store and retrieve encrypted
        records, support recovery mechanisms, apply access rules, send requested
        account emails, investigate problems and respond to privacy or security
        requests. Account authentication and vault unlocking are separate;
        resetting an account password does not recover a lost vault secret.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Providers and disclosures
      </h2>
      <p>
        Vercel hosts the website. Supabase provides account authentication,
        database and object storage. Google Gmail SMTP currently delivers
        authentication email and the temporary contact inbox is hosted by
        Google. Email providers process recipient addresses and message content,
        including authentication links; vault plaintext is not required for
        these emails. Information may also be disclosed where required by
        applicable law or necessary to investigate abuse. A user’s recorded
        family relationship alone does not grant access to records.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Processing locations
      </h2>
      <p>
        The configured Supabase database region is Mumbai. Hosting, email
        delivery, support and provider operations may involve processing in
        other countries. We do not promise that all data stays in India.
        Provider notices linked below describe their own processing; they do not
        replace this notice.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Browser storage, analytics and AI
      </h2>
      <p>
        Authentication uses browser storage to maintain sessions. Sign out on
        shared devices and protect access to your browser profile. The current
        secure application does not include advertising pixels, marketing
        analytics or AI analysis of vault contents. Hosting and authentication
        services still produce operational logs.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Retention and deletion
      </h2>
      <p>
        Records remain stored until deleted or the service ends, subject to
        technical and legal requirements. Deleting a record can enqueue
        encrypted-file cleanup; a deployed cleanup schedule and cloud restore
        process have not yet been verified. We cannot currently promise
        immediate removal from every provider log or backup. A finalized
        retention schedule is pending. Contact us for account deletion or
        retention questions; do not assume signing out deletes your account.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Your requests and choices
      </h2>
      <p>
        You can edit or delete records using available controls and request
        access, correction, export or deletion of account information through
        the contact below. Depending on applicable law, you may also have rights
        to object, restrict processing, withdraw consent where relied upon, or
        complain to a competent authority. We may need proportionate identity
        verification, but will never ask for your vault password or recovery
        phrase. Some requests may require manual handling; processing essential
        to the service cannot be stopped while continuing that service.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Other people and children
      </h2>
      <p>
        The beta is intended for adults aged 18 or older. Do not create a child
        account or upload children’s or other people’s sensitive information
        during testing. Only provide information you are authorized to use.
        Contact us if information was supplied without appropriate authority.
      </p>

      <h2
        style={{ fontSize: "1.5rem", marginTop: "30px", marginBottom: "10px" }}
      >
        Changes to this notice
      </h2>
      <p>
        The effective date and version identify this interim notice. A reviewed
        policy will replace it. Material changes will be identified when
        published and, where required, communicated or presented for consent
        before new processing begins. An interim policy does not remove
        statutory rights or excuse security obligations.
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
