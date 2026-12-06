import { useEffect, useRef, useState, useMemo } from "react"; // Added useMemo
import { VaultContext } from "./VaultContext";
import { VaultSession } from "../../modules/security/VaultSession";
import { V5VaultService } from "../../modules/vault/V5VaultService";
import {
  createVaultEnvelope,
  generateRecoverySecret,
  unlockVault,
  rewrapVaultPassword,
} from "../../modules/security/v5Crypto";
import { DatabaseProvider, AuthProvider } from "../../lib/providers";
import { AurevaError, safeFailure } from "../../modules/security/safeEvents";
import { Button, Card } from "../../components/ui/Primitives";
import SecureEntryFrame from "../../components/security/SecureEntryFrame";
import { MIN_PASSWORD_LENGTH, PASSWORD_HINT } from "../../lib/passwordPolicy";

const BACKGROUND_GRACE_MS = 5 * 60 * 1000;

export default function VaultGate({ session, children }) {
  const [vault, setVault] = useState(null),
    [loading, setLoading] = useState(true),
    [loaded, setLoaded] = useState(false),
    [error, setError] = useState(""),
    [decryptFailed, setDecryptFailed] = useState(false),
    [lockNotice, setLockNotice] = useState(""),
    [unlocked, setUnlocked] = useState(false),
    [busy, setBusy] = useState(false),
    [phrase, setPhrase] = useState(""),
    [recovery, setRecovery] = useState(false),
    [retry, setRetry] = useState(0);
  const controller = useRef(null),
    generation = useRef(0),
    unlockForm = useRef(null),
    backgroundTimer = useRef(null);
  if (!controller.current) controller.current = new VaultSession();

  useEffect(() => {
    let alive = true;
    DatabaseProvider.vault(session.user.id)
      .then((v) => {
        if (v && v.owner_id !== session.user.id)
          throw new Error("Vault owner mismatch.");
        if (alive) {
          setLoaded(true);
          setError("");
          setDecryptFailed(false);
          setVault(v);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (alive) {
          setError(safeFailure(e));
          setLoading(false);
        }
      });
    return () => {
      alive = false;
    };
  }, [session.user.id, retry]);

  useEffect(() => {
    const c = controller.current;
    const clearBackgroundTimer = () => {
      window.clearTimeout(backgroundTimer.current);
      backgroundTimer.current = null;
    };
    const operationGeneration = generation;
    const off = c.subscribe(() => {
      clearBackgroundTimer();
      unlockForm.current?.reset();
      generation.current++;
      setUnlocked(false);
      setPhrase("");
    });

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        clearBackgroundTimer();
        c.touch();
        return;
      }
      if (!c.unlocked || backgroundTimer.current) return;
      // Native file chooser dialogs can blur a window. Only a true background period starts this grace timer.
      backgroundTimer.current = window.setTimeout(() => {
        backgroundTimer.current = null;
        if (!c.unlocked) return;
        setLockNotice(
          "Your vault locked after five minutes in the background. Unlock it to continue.",
        );
        c.lock();
      }, BACKGROUND_GRACE_MS);
      c.touch();
    };

    const touch = () => c.touch();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pointerdown", touch);
    window.addEventListener("keydown", touch);

    return () => {
      operationGeneration.current++;
      off();
      clearBackgroundTimer();
      c.dispose();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointerdown", touch);
      window.removeEventListener("keydown", touch);
    };
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (busy || loading || !loaded) return;
    const form = new FormData(e.currentTarget),
      element = e.currentTarget,
      version = generation.current;
    setBusy(true);
    setError("");
    setDecryptFailed(false);
    setLockNotice("");
    try {
      let current = vault;
      if (current) {
        const latest = await DatabaseProvider.vault(session.user.id);
        if (version !== generation.current) throw new Error("Session changed.");
        if (
          !latest ||
          latest.owner_id !== session.user.id ||
          latest.id !== current.id
        )
          throw new AurevaError(
            "VAULT_UNAVAILABLE",
            "This vault could not be verified for the signed-in account. Sign in again before continuing.",
          );
        current = latest;
        setVault(current);
      }
      if (!current) {
        if (form.get("password") !== form.get("confirm"))
          throw new Error("Passwords do not match.");
        if (
          form.get("verify").trim().toLowerCase().replace(/\s+/g, " ") !==
          phrase
        )
          throw new Error("Recovery verification failed.");
        const row = await createVaultEnvelope(
          session.user.id,
          form.get("password"),
          phrase,
        );
        if (version !== generation.current) throw new Error("Session changed.");
        current = await DatabaseProvider.createVault({
          ...row,
          recovery_verified_at: new Date().toISOString(),
        });
        setVault(current);
      }
      let key = await unlockVault(
        current,
        recovery ? form.get("recovery") : form.get("password"),
        recovery,
      );
      if (recovery) {
        if (form.get("newPassword") !== form.get("newConfirm"))
          throw new Error("Passwords do not match.");
        const update = await rewrapVaultPassword(
          current,
          form.get("recovery"),
          form.get("newPassword"),
          true,
        );
        if (version !== generation.current) throw new Error("Session changed.");
        current = await DatabaseProvider.updateVault(
          current.id,
          update,
          current.wrapped_vmk_password.nonce,
        );
        setVault(current);
      }
      if (version !== generation.current) {
        key = null;
        throw new Error("Session changed.");
      }
      element.reset();
      setPhrase("");
      controller.current.unlock(key);
      setUnlocked(true);
    } catch (e) {
      if (version !== generation.current) {
        setLockNotice(
          "Unlock was cancelled because the secure session changed. Keep this window active and try again.",
        );
        return;
      }
      setError(
        /Passwords do not match|Recovery verification failed/.test(e.message)
          ? e.message
          : safeFailure(e),
      );
      setDecryptFailed(e?.name === "OperationError");
    } finally {
      element.reset();
      for (const name of [...form.keys()]) form.delete(name);
      setBusy(false);
    }
  }

  // FIX: Memoize the service so it isn't destroyed and recreated on every render
  const service = useMemo(
    () => (vault ? new V5VaultService(controller.current, vault) : null),
    [vault],
  );

  // FIX: Memoize the context value to prevent unnecessary re-renders of children during upload
  const contextValue = useMemo(
    () => ({
      controller: controller.current,
      vault,
      service,
      lock: () => controller.current.lock(),
      purge: async () => {
        controller.current.lock();
        await AuthProvider.signOut();
      },
      setVault,
    }),
    [vault, service],
  );

  if (unlocked && vault)
    return (
      <VaultContext.Provider value={contextValue}>
        {children}
      </VaultContext.Provider>
    );

  return (
    <SecureEntryFrame>
      <Card>
        <p className="eyebrow">ACCOUNT AUTHENTICATED · VAULT LOCKED</p>
        <h1>
          {loading
            ? "Opening your vault…"
            : vault
              ? recovery
                ? "Recover your vault"
                : "Unlock your private vault"
              : "Create your private vault"}
        </h1>
        <p className="muted">
          {session.user.email && <>Signed in as {session.user.email}. </>}
          Your account login and your vault secret protect different things.
          Only your vault secret can unlock your information.
        </p>
        {error && (
          <div className="notice" role="alert">
            {error}
            {decryptFailed &&
              " Check the signed-in account and use its vault password, or recover using your saved 24 words. Your account login password does not unlock the vault."}
            <Button
              disabled={busy}
              onClick={() => {
                setError("");
                setDecryptFailed(false);
                setLoading(true);
                setRetry((n) => n + 1);
              }}
            >
              {decryptFailed ? "Reload vault" : "Retry connection"}
            </Button>
          </div>
        )}
        {lockNotice && (
          <p className="notice" role="status">
            {lockNotice}
          </p>
        )}
        {!loading && loaded && (
          <form ref={unlockForm} className="stack-form" onSubmit={submit}>
            {recovery ? (
              <>
                <label>
                  24-word recovery secret
                  <textarea
                    required
                    name="recovery"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </label>
                <label>
                  New vault password
                  <input
                    type="password"
                    name="newPassword"
                    aria-label="New vault password"
                    minLength={MIN_PASSWORD_LENGTH}
                    required
                    autoComplete="new-password"
                  />
                  <small className="field-hint">{PASSWORD_HINT}</small>
                </label>
                <label>
                  Confirm new vault password
                  <input
                    type="password"
                    name="newConfirm"
                    minLength={MIN_PASSWORD_LENGTH}
                    required
                    autoComplete="new-password"
                  />
                </label>
              </>
            ) : (
              <label>
                Vault password
                <input
                  type="password"
                  name="password"
                  aria-label="Vault password"
                  required
                  minLength={vault ? undefined : MIN_PASSWORD_LENGTH}
                  autoComplete={vault ? "current-password" : "new-password"}
                />
                {!vault && (
                  <small className="field-hint">
                    {PASSWORD_HINT} Your recovery phrase contains 24 words and
                    is separate.
                  </small>
                )}
              </label>
            )}
            {!vault && (
              <>
                <label>
                  Confirm vault password
                  <input
                    type="password"
                    name="confirm"
                    required
                    minLength={MIN_PASSWORD_LENGTH}
                    autoComplete="new-password"
                  />
                </label>
                {!phrase ? (
                  <Button
                    onClick={() => setPhrase(generateRecoverySecret())}
                    type="button"
                  >
                    Generate recovery secret
                  </Button>
                ) : (
                  <>
                    <div className="recovery-words">
                      {phrase.split(" ").map((word, i) => (
                        <span key={i}>
                          <small>{i + 1}</small>
                          {word}
                        </span>
                      ))}
                    </div>
                    <p className="muted">
                      Write all 24 words down in order and keep them offline.
                      Anyone with these words and your encrypted vault can
                      recover it.
                    </p>
                    <label>
                      Verify all 24 words
                      <textarea
                        name="verify"
                        required
                        autoComplete="off"
                        spellCheck={false}
                        placeholder="Enter the words from your saved copy"
                      />
                    </label>
                  </>
                )}
              </>
            )}
            <Button variant="primary" disabled={busy || (!vault && !phrase)}>
              {busy
                ? "Working securely…"
                : vault
                  ? recovery
                    ? "Recover & replace vault password"
                    : "Unlock vault"
                  : "Verify recovery & create vault"}
            </Button>
          </form>
        )}
        {vault && (
          <Button
            disabled={busy}
            onClick={() => {
              unlockForm.current?.reset();
              setRecovery(!recovery);
              setError("");
              setDecryptFailed(false);
            }}
          >
            {recovery ? "Use vault password" : "Recover using 24 words"}
          </Button>
        )}
        <Button
          title="Sign out of this account and return to the sign-in form"
          onClick={() =>
            AuthProvider.signOut().catch((e) => setError(safeFailure(e)))
          }
        >
          Back to sign in
        </Button>
      </Card>
    </SecureEntryFrame>
  );
}
