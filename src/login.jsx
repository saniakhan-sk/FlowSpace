import { useState } from "react";
import "./login.css";

function login({ onSuccess }) {
  const [mode, setMode] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "signup" && !name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password");
      return;
    }

    // Save user information
    if (mode === "signup") {
      localStorage.setItem("flowspaceName", name);
      localStorage.setItem("flowspaceEmail", email);
    }

    // Login user
    localStorage.setItem("flowspaceLoggedIn", "true");

    const savedName =
      localStorage.getItem("flowspaceName") || name || "User";

    onSuccess(savedName);
  };

  return (
    <div className="login-page">

      <div className="login-card">

        {/* LOGO */}

        <div className="login-logo">
          <div className="login-logo-icon">
            F
          </div>

          <div>
            <h1>FlowSpace</h1>
            <span>Productivity Hub</span>
          </div>
        </div>


        {/* WELCOME */}

        <div className="login-heading">

          <h2>
            {mode === "login"
              ? "Welcome back! 👋"
              : "Create your account ✨"}
          </h2>

          <p>
            {mode === "login"
              ? "Organize your work. Achieve your goals."
              : "Start your productivity journey today."}
          </p>

        </div>


        {/* LOGIN / SIGN UP TABS */}

        <div className="auth-tabs">

          <button
            className={mode === "login" ? "tab active" : "tab"}
            onClick={() => setMode("login")}
            type="button"
          >
            Login
          </button>

          <button
            className={mode === "signup" ? "tab active" : "tab"}
            onClick={() => setMode("signup")}
            type="button"
          >
            Sign Up
          </button>

        </div>


        {/* FORM */}

        <form onSubmit={handleSubmit}>

          {mode === "signup" && (

            <div className="input-group">

              <label>Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

            </div>

          )}


          <div className="input-group">

            <label>Email</label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>


          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

          </div>


          <button
            type="submit"
            className="login-button"
          >
            {mode === "login"
              ? "Login →"
              : "Create Account →"}
          </button>

        </form>


        {/* SWITCH */}

        <div className="switch-text">

          {mode === "login" ? (
            <>
              Don't have an account?

              <button
                onClick={() => setMode("signup")}
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?

              <button
                onClick={() => setMode("login")}
              >
                Login
              </button>
            </>
          )}

        </div>


        <div className="login-footer">
          ✦ Your space. Your progress. ✦
        </div>

      </div>

    </div>
  );
}

export default Login;