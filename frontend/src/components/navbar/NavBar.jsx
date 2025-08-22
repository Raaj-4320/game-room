import { useState } from "react";
import "./NavBar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [hoverSupport, setHoverSupport] = useState(false);

  return (
    <>
      {/* Top black bar */}
      <div className="top-bar">
        <div className="social-icons">
          <i className="fab fa-youtube"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-tiktok"></i>
          <i className="fab fa-reddit"></i>
        </div>
        <div className="top-text">🎧 Welcome to our store</div>
        <div className="top-links">
          <a href="#">Faqs</a>
          <a href="#">Contact us</a>
        </div>
      </div>

      {/* Navbar */}
      <header className="navbar">
        {/* Hamburger (mobile) */}
        <button
          aria-label="Open menu"
          className={`hamburger ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Logo */}
        <div className="logo">VORTEX</div>

        {/* Desktop nav */}
        <nav className="desktop-nav">
          <ul>
            <li>
              <a href="#">HOME</a>
            </li>

            <li
              className="has-dropdown"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              <a href="#">
                CATALOG
                {hover ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="white"
                    viewBox="0 0 16 16"
                  >
                    <path d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="white"
                    viewBox="0 0 16 16"
                  >
                    <path d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                  </svg>
                )}
              </a>
            </li>

            <li>
              <a href="#" className="sale-link">
                <span className="hot-badge">HOT</span>
                <span className="sale-text">SALE</span>
              </a>
            </li>

            <li>
              <a href="#">BLOG</a>
            </li>

            <li
              className="has-dropdown"
              onMouseEnter={() => setHoverSupport(true)}
              onMouseLeave={() => setHoverSupport(false)}
            >
              <a href="#">
                SUPPORT
                {hoverSupport ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="white"
                    viewBox="0 0 16 16"
                  >
                    <path d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="white"
                    viewBox="0 0 16 16"
                  >
                    <path d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                  </svg>
                )}
              </a>
            </li>
          </ul>
        </nav>

        {/* Right-side icons */}
        <div className="nav-icons">
          <i className="fas fa-search desktop-only"></i>
          <i className="fas fa-globe desktop-only"></i>
          <i className="fas fa-user desktop-only"></i>
          <button className="cart-btn">$0.00</button>
        </div>
      </header>

      <aside
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div>
          <div className="mobile-menu-sidebar">
            <div className="login-button-sidemenu">
              <button className="alt-btn">Alternative</button>
            </div>
            <div className="ul-list-mobile">
            <ul>
  <li><a href="#">HOME</a></li>
  <li><a href="#">CATALOG</a></li>
  <li>
    <a href="#" className="sale-link">
      <span className="sale-text">SALE</span>
      <span className="hot-badge">HOT</span>
    </a>
  </li>
  <li><a href="#">BLOG</a></li>
  <li><a href="#">SUPPORT</a></li>
</ul>

            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
