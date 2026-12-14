import { ArrowLeft, HeartHandshake, Landmark, LogIn, ShieldCheck, UserRound, UserPlus, Mail, Phone, LockKeyhole, KeyRound } from "lucide-react";
import { useState } from "react";
import { useI18n } from "../i18n";
import nirbhaymindLogo from "../assets/nirbhaymind_logo.jpg";

function Login({ onBack, onLogin, onStateAdmin, loading, error }) {
  const { t } = useI18n();
  const [victimId, setVictimId] = useState("");
  const [caseId, setCaseId] = useState("");
  const [counsellorId, setCounsellorId] = useState("");
  const [role, setRole] = useState("victim");
  const [view, setView] = useState("login");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const submit = (event) => {
    event.preventDefault();
    onLogin(
      role,
      role === "victim" ? victimId.trim() : counsellorId.trim(),
      role === "victim" ? caseId.trim() : ""
    );
  };

  const openView = (nextView) => {
    setFormMessage("");
    setView(nextView);
  };

  const submitRegistration = (event) => {
    event.preventDefault();
    setFormMessage("");
    if (password.length < 8) {
      setFormMessage("Password must contain at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setFormMessage("Passwords do not match.");
      return;
    }
    setFormMessage("Registration is not connected to an account service yet. Your details have not been saved. Please contact the NirbhayMind team.");
  };

  const submitPasswordReset = (event) => {
    event.preventDefault();
    setFormMessage("Password reset is not connected to an email/SMS service yet. No reset link has been sent.");
  };

  if (view !== "login") {
    const isRegister = view === "register";
    return (
      <main className="login-page">
        <form className="login-card auth-secondary-card" onSubmit={isRegister ? submitRegistration : submitPasswordReset}>
          <button className="login-back" type="button" onClick={() => openView("login")}>
            <ArrowLeft size={19} /> Back to login
          </button>
          <img className="login-logo" src={nirbhaymindLogo} alt="NirbhayMind" />
          <h1>{isRegister ? "Create your account" : "Reset your password"}</h1>
          <p>{isRegister ? "Join NirbhayMind to access support and resources." : "Enter your registered email address to request a password reset."}</p>

          <label htmlFor="auth-email"><Mail size={15} /> Email address</label>
          <input id="auth-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />

          {isRegister && (
            <>
              <label htmlFor="auth-mobile"><Phone size={15} /> Mobile number</label>
              <input id="auth-mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="Enter mobile number" value={mobile} onChange={(e) => setMobile(e.target.value)} pattern="[+]?[0-9\\s-]{10,15}" title="Enter a valid mobile number" required />
              <label htmlFor="auth-password"><LockKeyhole size={15} /> Password</label>
              <input id="auth-password" type="password" autoComplete="new-password" placeholder="At least 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
              <label htmlFor="auth-confirm-password"><KeyRound size={15} /> Confirm password</label>
              <input id="auth-confirm-password" type="password" autoComplete="new-password" placeholder="Re-enter your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </>
          )}

          {formMessage && <div className="login-error auth-form-message" role="status">{formMessage}</div>}
          <button className="login-submit" type="submit">
            {isRegister ? <UserPlus size={18} /> : <Mail size={18} />}
            {isRegister ? "Create account" : "Send reset link"}
          </button>
          {!isRegister && <p className="auth-form-footnote">If you no longer have access to your email, contact the support team.</p>}
          {isRegister && <p className="auth-form-footnote">Your information should only be submitted through the official secure registration service.</p>}
        </form>
      </main>
    );
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submit}>
        <button className="login-back" type="button" onClick={onBack}>
          <ArrowLeft size={19} />
          {t("Back")}
        </button>
        <img className="login-logo" src={nirbhaymindLogo} alt="NirbhayMind" />
        <h1>{t("Login to NirbhayMind")}</h1>
        <p>{t("Choose how you want to access NirbhayMind.")}</p>
        <button className="login-state-admin" type="button" onClick={onStateAdmin}>
          <Landmark size={19} />
          <span><b>State Administrator Dashboard</b><small>Open statewide dashboard preview</small></span>
          <span className="login-state-admin-arrow">→</span>
        </button>
        <div className="login-role-options" role="group" aria-label="Login type">
          <button type="button" className={`login-role-option ${role === "victim" ? "selected" : ""}`} onClick={() => setRole("victim")}>
            <UserRound size={18} /><span>Victim</span>
          </button>
          <button type="button" className={`login-role-option ${role === "counsellor" ? "selected" : ""}`} onClick={() => setRole("counsellor")}>
            <HeartHandshake size={18} /><span>Counsellor</span>
          </button>
        </div>
        {role === "victim" ? (
          <>
            <label htmlFor="victim-id">{t("Victim ID")}</label>
            <input id="victim-id" type="text" placeholder="Victim ID" value={victimId} onChange={(e) => setVictimId(e.target.value)} />
            <label htmlFor="case-id">{t("Case ID")}</label>
            <input id="case-id" type="text" placeholder="Case ID" value={caseId} onChange={(e) => setCaseId(e.target.value)} />
          </>
        ) : (
          <>
            <label htmlFor="counsellor-id">Counsellor ID</label>
            <input id="counsellor-id" type="text" placeholder="e.g. COU1001" value={counsellorId} onChange={(e) => setCounsellorId(e.target.value)} />
          </>
        )}
        {error && <div className="login-error" role="alert">{t(error)}</div>}
        <button className="login-submit" type="submit" disabled={loading}>
          <LogIn size={18} />{loading ? t("Checking details...") : t("Login")}
        </button>
        <div className="login-auth-links">
          <button type="button" onClick={() => openView("forgot")}>Forgot password?</button>
          <span>New to NirbhayMind?</span>
          <button type="button" className="login-register-button" onClick={() => openView("register")}><UserPlus size={17} /> Register</button>
        </div>
        <div className="login-privacy"><ShieldCheck size={16} />{t("Your information is private and secure.")}</div>
      </form>
    </main>
  );
}

export default Login;
