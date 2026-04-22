import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nh-nav">
      <a href="/" className="nh-nav-brand">NativeHustle2600</a>

      <ul className={`nh-nav-links ${menuOpen ? "open" : ""}`}>
        {["Home", "Shop", "About", "Contact"].map(l => (
          <li key={l}><a href="#" onClick={() => setMenuOpen(false)}>{l}</a></li>
        ))}
      </ul>

      <div className="nh-nav-right">
        <button className="nh-cart-btn" aria-label="Cart">
          🛒
        </button>
        <button
          className="nh-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}
