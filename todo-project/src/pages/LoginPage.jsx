// 
import { useState } from "react";
import "./LoginPage.css";
import { useNavigate, Link } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (!value) setEmailError("Email is required");
    else if (!emailRegex.test(value)) setEmailError("Invalid email format");
    else setEmailError("");
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordError(value ? "" : "Password is required");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (emailError || passwordError || !email || !password) return;

    try {
      const res = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await res.json();

      if (!res.ok) {
        setEmailError(result.error);
        return;
      }

      // ✅ CORRECT KEY
      localStorage.setItem("userId", result.user_id);

      alert("Login successful");

      // ✅ CORRECT ROUTE
      navigate("/todo");

    } catch {
      setEmailError("Server error");
    }
  };

  return (
    <div className="card-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="Email"
        />
        {emailError && <p className="error">{emailError}</p>}

        <input
          type="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="Password"
        />
        {passwordError && <p className="error">{passwordError}</p>}

        <button
          className="btn"
          disabled={emailError || passwordError || !email || !password}
        >
          Login
        </button>
      </form>

      <Link to="/register">New user? Register</Link>
    </div>
  );
}

export default LoginPage;
