import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <h2>Quiz Hub</h2>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/quiz">Quiz</Link>
        <Link to="/result">Result</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </div>
  );
}

export default Navbar;