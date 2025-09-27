// src/components/NavBar.js
import React, { useState } from "react";
import { Link } from "react-router-dom";


export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="nav-left">
          <button
            className="icon-btn"
            aria-label="Menu"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>
          <button className="icon-btn" aria-label="Search">🔍</button>
        </div>

        <div className="nav-logo">
          <span className="logo-box">D'Vinci Blog</span>

        </div>

        <div className="nav-right">
          <Link to="">
            <button className="subscribe-btn">Subscribe</button>

          </Link>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Side Drawer */}
      <aside className={`side-drawer ${menuOpen ? "open" : ""}`}>
        <button
          className="close-btn"
          aria-label="Close Menu"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>
        <nav className="drawer-nav">
          <a href="/">Home</a>
          <a href="/article/1">Articles</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/login">Login</a>
        </nav>
      </aside>
    </>
  );
}
