import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ResetPassword() {
  const { user, profile, loading, profileLoading, updatePassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    const { error: updateError } = await updatePassword(password);
    setBusy(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setSuccess("Your password has been updated. You can now sign in with your new password.");
    window.setTimeout(() => navigate("/login", { replace: true }), 1200);
  }

  if (loading || profileLoading) return <main className="login-page"><p>Verifying reset link...</p></main>;
  if (!user) return <main className="login-page"><section className="login-card"><h1>Reset link expired</h1><p>Request a new password reset link from the login page.</p><button className="login-submit" onClick={() => navigate("/login")}>Back to login</button></section></main>;

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submit}>
        <h1>Choose a new password</h1>
        <p>Use at least 8 characters.</p>
        <label htmlFor="new-password">New password</label>
        <input id="new-password" type="password" minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <label htmlFor="confirm-password">Confirm password</label>
        <input id="confirm-password" type="password" minLength={8} autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} required />
        {error && <div className="login-error" role="alert">{error}</div>}
        {success && <p role="status">{success}</p>}
        <button className="login-submit" type="submit" disabled={busy}>{busy ? "Updating..." : "Update password"}</button>
      </form>
    </main>
  );
}
