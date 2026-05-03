"use client";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <section className="hero">
        {/* Background photo */}
        <div className="hero-img-wrap">
          <img
            className="hero-img"
            src="https://www.figma.com/api/mcp/asset/24a20cf7-4de7-489e-aedf-555af89803ab"
            alt=""
          />
        </div>

        {/* Frosted-glass blur overlay */}
        <div className="hero-overlay" />

        {/* Navbar */}
        <nav className="nav">
          <a href="#" className="nav-logo">H.Studio</a>
          <ul className="nav-links">
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Projects</a></li>
            <li><a href="#">News</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
          <a href="#" className="btn nav-btn">Let&apos;s talk</a>
          <button
            className="nav-hamburger"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <span /><span /><span />
          </button>
        </nav>

        {/* Hero content */}
        <div className="hero-content">
          <div className="hero-top">
            <p className="hero-label">[ Hello i&apos;m ]</p>
            <h1 className="hero-name">Harvey&nbsp;&nbsp;&nbsp;Specter</h1>
          </div>
          <div className="hero-bottom">
            <div className="hero-desc-block">
              <p className="hero-desc">
                H.Studio is a <em>full-service</em> creative studio creating
                beautiful digital experiences and products. We are an{" "}
                <em>award winning</em> design and art group specializing in
                branding, web design and engineering.
              </p>
              <a href="#" className="btn">Let&apos;s talk</a>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile menu overlay */}
      <div
        className={`mobile-menu${menuOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
      >
        <div className="mobile-menu-header">
          <a href="#" className="mobile-menu-logo">H.Studio</a>
          <button
            className="mobile-menu-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <span /><span />
          </button>
        </div>
        <ul className="mobile-menu-links">
          {["About", "Services", "Projects", "News", "Contact"].map((item) => (
            <li key={item}>
              <a href="#" onClick={() => setMenuOpen(false)}>{item}</a>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-footer">
          <a href="#" className="btn" style={{ width: "100%", justifyContent: "center" }}>
            Let&apos;s talk
          </a>
        </div>
      </div>
    </>
  );
}
