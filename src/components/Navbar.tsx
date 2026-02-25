import { useState } from "react";
import "../styles/Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="logo-icon">⚡</span>
        <span className="logo-text">InventoBox</span>
      </div>

      <ul className={`navbar-links${menuOpen ? " open" : ""}`}>
        <li><a href="#hero" onClick={handleNavClick}>Home</a></li>
        <li><a href="#showcase" onClick={handleNavClick}>Products</a></li>
        <li><a href="#help-student" onClick={handleNavClick}>Why Us</a></li>
        <li><a href="#details" onClick={handleNavClick}>Details</a></li>
        <li><a href="#projects" onClick={handleNavClick}>Projects</a></li>
        <li><a href="#feedback" onClick={handleNavClick}>Reviews</a></li>
        <li className="mobile-cta-item">
          <a href="#hero" className="navbar-cta" onClick={handleNavClick}>Buy Now</a>
        </li>
      </ul>

      <a href="#hero" className="navbar-cta desktop-cta">Buy Now</a>

      <button
        className={`hamburger${menuOpen ? " active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {menuOpen && <div className="menu-overlay" onClick={() => setMenuOpen(false)} />}
    </nav>
  );
};

export default Navbar;
