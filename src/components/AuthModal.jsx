import { useEffect, useState } from "react";

function AuthModal({ initialMode = "signup", onClose, onSubmit, onGoogleSignIn }) {
  const [mode, setMode] = useState(initialMode);
  const [method, setMethod] = useState("email");

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onSubmit?.({
      mode,
      name: formData.get("name")?.toString().trim() ?? "",
      method,
      email: method === "email" ? formData.get("email")?.toString().trim() ?? "" : "",
      phone: method === "phone" ? formData.get("phone")?.toString().trim() ?? "" : "",
      password: formData.get("password")?.toString() ?? "",
    });
  }

  return (
    <div
      className="auth-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="auth-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >
        <button
          className="auth-close"
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          ×
        </button>

        <p className="auth-kicker">Your campus community</p>
        <h2 id="auth-title">
          {mode === "signup" ? "Join UniKoyo" : "Welcome back"}
        </h2>
        <p className="auth-description">
          {mode === "signup"
            ? "Create an account to find and share great things on campus."
            : "Log in to continue to your campus marketplace."}
        </p>

        <button
          className="google-auth-button"
          type="button"
          onClick={() => onGoogleSignIn?.()}
        >
          <span aria-hidden="true">G</span>
          Continue with Google
        </button>

        <div className="auth-divider"><span>or continue with</span></div>

        <div className="auth-methods" aria-label="Choose a verification method">
          <button
            type="button"
            className={method === "email" ? "selected" : ""}
            aria-pressed={method === "email"}
            onClick={() => setMethod("email")}
          >
            Email
          </button>
          <button
            type="button"
            className={method === "phone" ? "selected" : ""}
            aria-pressed={method === "phone"}
            onClick={() => setMethod("phone")}
          >
            Phone
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <label>
              Full name
              <input
                autoComplete="name"
                name="name"
                placeholder="Your name"
                required
              />
            </label>
          )}

          {method === "email" ? (
            <label>
              Email address
              <input
                autoComplete="email"
                name="email"
                type="email"
                placeholder="you@university.edu"
                required
              />
            </label>
          ) : (
            <label>
              Phone number
              <input
                autoComplete="tel"
                name="phone"
                type="tel"
                placeholder="+1 555 000 0000"
                required
              />
            </label>
          )}

          <label>
            Password
            <input
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              minLength="8"
              name="password"
              type="password"
              placeholder="At least 8 characters"
              required
            />
          </label>

          <button className="auth-submit-button" type="submit">
            {mode === "signup" ? "Create account" : "Log in"}
          </button>
        </form>

        <p className="auth-switch">
          {mode === "signup" ? "Already have an account?" : "New to UniKoyo?"}{" "}
          <button
            type="button"
            onClick={() => setMode(mode === "signup" ? "login" : "signup")}
          >
            {mode === "signup" ? "Log in" : "Sign up"}
          </button>
        </p>

        <p className="auth-terms">
          Email or phone verification should be completed before enabling the
          account.
        </p>
      </section>
    </div>
  );
}

export default AuthModal;