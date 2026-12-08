import { ArrowLeft, LogIn, ShieldCheck, UserRound, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import { useAuth } from "../auth/AuthContext";
import nirbhaymindLogo from "../assets/nirbhaymind_logo.jpg";

function Login({ onBack, onLogin, loading: parentLoading, error: parentError, initialMode = "login" }) {
  const { t } = useI18n();
  const { signUp, resetPassword } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [loginAudience, setLoginAudience] = useState("victim");
  useEffect(() => { setMode(initialMode); }, [initialMode]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const loading = busy || parentLoading;

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (mode === "login") {
      await onLogin("victim", email.trim(), password);
      return;
    }
    setBusy(true);
    try {
      if (mode === "register") {
        const { data, error: signUpError } = await signUp({
          email: email.trim(),
          password,
          fullName: fullName.trim(),
        });
        if (signUpError) throw signUpError;
        setMessage(data.session
          ? "Your account has been created. Continue by linking your Victim ID and Case ID."
          : "Account created. Check your email to confirm your address, then sign in to link your existing case.");
        setMode("login");
      } else {
        const { error: resetError } = await resetPassword(email.trim());
        if (resetError) throw resetError;
        setMessage("If an account exists for this email, a password reset link has been sent.");
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submit}>
        <button className="login-back" type="button" onClick={mode === "login" ? onBack : () => { setMode("login"); setError(""); setMessage(""); }}>
          <ArrowLeft size={19} />
          {mode === "login" ? t("Back") : "Back to login"}
        </button>
        <img className="login-logo" src={nirbhaymindLogo} alt="NirbhayMind" />
        <h1>{mode === "register" ? "Create your account" : mode === "forgot" ? "Reset your password" : loginAudience === "state_admin" ? "State Administrator Sign In" : t("Login to NirbhayMind")}</h1>
        <p>{mode === "register"
          ? "Create a secure account to access your existing NirbhayMind case."
          : mode === "forgot"
            ? "Enter your registered email and we'll send a password reset link."
            : loginAudience === "state_admin" ? "Authorised state administrators only. Your access is determined by your assigned Supabase role." : "Sign in securely with your registered email and password."}</p>

        {mode === "register" && (
          <>
            <label htmlFor="full-name">Full name</label>
            <input id="full-name" type="text" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </>
        )}

        <label htmlFor="auth-email">Email address</label>
        <input id="auth-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />

        {mode !== "forgot" && (
          <>
            <label htmlFor="auth-password">Password</label>
            <input id="auth-password" type="password" autoComplete={mode === "register" ? "new-password" : "current-password"} minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required />
          </>
        )}

        {(error || parentError) && <div className="login-error" role="alert">{error || parentError}</div>}
        {message && <div className="login-privacy" role="status">{message}</div>}

        <button className="login-submit" type="submit" disabled={loading}>
          {mode === "login" ? <LogIn size={18} /> : mode === "register" ? <UserRound size={18} /> : <Mail size={18} />}
          {loading ? "Please wait..." : mode === "login" ? "Login" : mode === "register" ? "Create account" : "Send reset link"}
        </button>

        {mode === "login" && (
          <div className="login-auth-links">
            <button type="button" onClick={() => { setMode("forgot"); setError(""); setMessage(""); }}>Forgot password?</button>
            <button type="button" onClick={() => { setMode("register"); setError(""); setMessage(""); }}>Create victim account</button>
            <button type="button" onClick={() => setLoginAudience((current) => current === "state_admin" ? "victim" : "state_admin")}>{loginAudience === "state_admin" ? "Back to regular login" : "State Administrator access"}</button>
          </div>
        )}
        {mode === "register" && <p className="login-privacy"><ShieldCheck size={16} /> Staff and administrator accounts are provisioned by an authorised administrator.</p>}
        {mode === "login" && <div className="login-privacy"><ShieldCheck size={16} />Your information is private and secure.</div>}
      </form>
    </main>
  );
}

export default Login;
