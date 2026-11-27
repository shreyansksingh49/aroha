
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">

      {/* Logo - opens homepage */}
      <Link to="/" className="logo">
        Ghar<span>Se</span>
      </Link>

      {/* Navigation */}
      <nav className="nav-links">
        <Link to="/pgs">Find a PG</Link>
        <Link to="/list-your-pg">List Your PG</Link>
        <Link to="/about">About Us</Link>
      </nav>

      {/* Login */}
      <button className="login-btn">
        Login
      </button>

    </header>
  );
}

export default Navbar;
