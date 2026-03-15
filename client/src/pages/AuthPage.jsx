export function AuthPage({
  session,
  authMode,
  setAuthMode,
  authForm,
  setAuthForm,
  authMessage,
  onAuthSubmit
}) {
  return (
    <section className="single-column">
      <div className="card narrow-card">
        <p className="eyebrow">Account</p>
        <h2>{session ? "Account Session" : authMode === "register" ? "Create Account" : "Login"}</h2>
        <p className="section-copy">
          {session
            ? `Signed in as ${session.user.email}`
            : "Use this page to create your account or sign back in."}
        </p>

        {!session ? (
          <form className="transaction-form" onSubmit={onAuthSubmit}>
            {authMode === "register" ? (
              <input
                placeholder="Full name"
                value={authForm.name}
                onChange={(event) => setAuthForm({ ...authForm, name: event.target.value })}
                required
              />
            ) : null}
            <input
              placeholder="Email"
              type="email"
              value={authForm.email}
              onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })}
              required
            />
            <input
              placeholder="Password"
              type="password"
              value={authForm.password}
              onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })}
              required
            />
            <button type="submit">{authMode === "register" ? "Register" : "Login"}</button>
          </form>
        ) : null}

        <p className="helper-text">{authMessage}</p>

        {!session ? (
          <button
            type="button"
            className="secondary-button"
            onClick={() => setAuthMode(authMode === "register" ? "login" : "register")}
          >
            Switch to {authMode === "register" ? "login" : "register"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
