import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Welcome to Todo App</h1>
        <p>Manage your tasks efficiently and stay organized</p>

        <div className="home-buttons">
          <Link to="/login" className="btn">Login</Link>
          <Link to="/register" className="btn secondary">Register</Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
