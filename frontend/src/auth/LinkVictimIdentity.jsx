import { useState } from "react";
import { useAuth } from "./AuthContext";
import { supabase } from "../lib/supabase";

const API_URL = import.meta.env.VITE_API_URL || "";

export default function LinkVictimIdentity({ onComplete }) {
  const { session, profile, refreshProfile, signOut } = useAuth();
  const [victimId, setVictimId] = useState("");
  const [caseId, setCaseId] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/auth/link-victim`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ victimId: victimId.trim(), caseId: caseId.trim() }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "Unable to verify your victim identity");
      await refreshProfile();
      onComplete?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submit}>
        <h1>Complete your NirbhayMind account</h1>
        <p>Your email is verified. Link your existing case using the Victim ID and Case ID issued to you.</p>
        <label htmlFor="link-victim-id">Victim ID</label>
        <input id="link-victim-id" value={victimId} onChange={(e) => setVictimId(e.target.value)} required autoComplete="off" />
        <label htmlFor="link-case-id">Case ID</label>
        <input id="link-case-id" value={caseId} onChange={(e) => setCaseId(e.target.value)} required autoComplete="off" />
        {error && <div className="login-error" role="alert">{error}</div>}
        <button className="login-submit" type="submit" disabled={busy}>{busy ? "Verifying..." : "Verify and continue"}</button>
        <button className="login-back" type="button" onClick={() => signOut()}>Sign out</button>
      </form>
    </main>
  );
}
