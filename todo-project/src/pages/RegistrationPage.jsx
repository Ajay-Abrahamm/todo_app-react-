import { useState } from "react";
// import './Home.css';
import { useNavigate, Link } from 'react-router-dom';
import './RegistrationPage.css';

function RegistrationPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const navigate = useNavigate();

  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (!value) {
      setEmailError("Email is required");
    } else if (!emailRegex.test(value)) {
      setEmailError("Invalid email format");
    } else {
      setEmailError("");
    }
  };

  
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (!value) {
      setPasswordError("Password is required");
    } else if (!passwordRegex.test(value)) {
      setPasswordError(
        "8+ chars, uppercase, lowercase, number & special char required"
      );
    } else {
      setPasswordError("");
    }
  };

  
  const handleSubmit = async () => {
    if (emailError || passwordError || !email || !password) return;

    try {
      const res = await fetch(" http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const result = await res.json();

      if (!res.ok) {
        setEmailError(result.message);
        return;
      }

      localStorage.setItem("userId", result.userId);
      alert("Registration successful");
      navigate("/todopage");

    } catch {
      setEmailError("Server error");
    }
  };

  return (
    <div className="card-container">
      <h2>Register</h2>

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
        onClick={handleSubmit}
        disabled={emailError || passwordError || !email || !password}
      >
        Register
      </button>

      <Link to="/login">Already user? Login</Link>
    </div>
  );
}

export default RegistrationPage;