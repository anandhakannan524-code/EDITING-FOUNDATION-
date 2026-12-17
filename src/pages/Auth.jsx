import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { Crown, Mail, Lock, Sparkles } from "lucide-react";
import "./Auth.css";

const providers = [
  { name: "Google", provider: "google", mark: "G" },
  { name: "GitHub", provider: "github", mark: "GH" },
  { name: "Facebook", provider: "facebook", mark: "f" },
  { name: "Discord", provider: "discord", mark: "D" },
];

export default function Auth({ onClose }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) onClose?.();
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session && active) onClose?.();
      }
    );

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [onClose]);

  async function handleSocialLogin(provider) {
    setSocialLoading(provider);
    setError("");
    setMessage("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      setError(error.message);
      setSocialLoading("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        if (data.session) {
          onClose?.();
        } else {
          setMessage("Account created! Check your email to verify your account.");
        }
      } else if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        onClose?.();
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });

        if (error) throw error;
        setMessage("Password recovery instructions have been sent to your email.");
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-overlay">
      <section className="auth-card">
        <div className="auth-brand">
          <span className="auth-crown"><Crown size={27} /></span>
          <span>EDITING <b>FOUNDATION</b></span>
          <small>THE CREATOR ECOSYSTEM</small>
        </div>

        <div className="auth-heading">
          <Sparkles size={18} />
          <span>YOUR CREATOR JOURNEY STARTS HERE</span>
        </div>

        <h1>
          {mode === "login" ? "WELCOME BACK." :
           mode === "register" ? "JOIN THE FOUNDATION." :
           "RESET PASSWORD."}
        </h1>

        <p className="auth-description">
          {mode === "login"
            ? "Sign in to access your creator account."
            : mode === "register"
            ? "Create your account and join our creator ecosystem."
            : "Enter your email to receive password recovery instructions."}
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email address</label>
          <div className="auth-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          {mode !== "recovery" && (
            <>
              <label>Password</label>
              <div className="auth-input">
                <Lock size={18} />
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  minLength={8}
                  required
                />
              </div>
            </>
          )}

          {mode === "login" && (
            <button
              className="auth-text-button"
              type="button"
              onClick={() => {
                setMode("recovery");
                setMessage("");
                setError("");
              }}
            >
              Forgot password?
            </button>
          )}

          {error && <p className="auth-error">{error}</p>}
          {message && <p className="auth-message">{message}</p>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? "PLEASE WAIT..." :
             mode === "login" ? "SIGN IN" :
             mode === "register" ? "CREATE ACCOUNT" :
             "SEND RECOVERY EMAIL"}
          </button>
        </form>

        {mode !== "recovery" && (
          <>
            <div className="auth-divider"><span>OR CONTINUE WITH</span></div>

            <div className="social-grid">
              {providers.map(({ name, provider, mark }) => (
                <button
                  className="social-button"
                  key={provider}
                  type="button"
                  disabled={!!socialLoading || loading}
                  onClick={() => handleSocialLogin(provider)}
                >
                  <span className="social-mark">{mark}</span>
                  {socialLoading === provider
                    ? "CONNECTING..."
                    : `Continue with ${name}`}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="auth-switch">
          {mode === "login" ? (
            <>
              New to the Foundation?{" "}
              <button onClick={() => {
                setMode("register");
                setMessage("");
                setError("");
              }}>
                Create account
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button onClick={() => {
                setMode("login");
                setMessage("");
                setError("");
              }}>
                Sign in
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
