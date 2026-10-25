import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Compass, Sparkles, ChevronRight } from "lucide-react";
import OrbitalLogo from "./OrbitalLogo";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Our Mission", path: "/mission" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 90,
          padding: scrolled ? "12px 20px" : "20px 24px",
          transition: "all 0.3s ease"
        }}
      >
        <div
          className="glass-nav"
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            borderRadius: "18px",
            padding: "10px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: scrolled
              ? "0 14px 35px rgba(0, 0, 0, 0.6), 0 0 20px rgba(57, 169, 255, 0.12)"
              : "0 8px 30px rgba(0, 0, 0, 0.4)"
          }}
        >
          {/* Logo */}
          <OrbitalLogo showTagline={false} size="md" />

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: "none",
              alignItems: "center",
              gap: "32px"
            }}
            className="desktop-nav-menu"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                style={({ isActive }) => ({
                  color: isActive ? "#58E6FF" : "#A7B4CC",
                  textDecoration: "none",
                  fontSize: "0.92rem",
                  fontFamily: "var(--font-heading)",
                  fontWeight: isActive ? "600" : "500",
                  letterSpacing: "0.04em",
                  transition: "all 0.25s ease",
                  position: "relative",
                  padding: "6px 2px"
                })}
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <span
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: "15%",
                          right: "15%",
                          height: "2px",
                          borderRadius: "2px",
                          background: "linear-gradient(90deg, #58E6FF, #8857FF)",
                          boxShadow: "0 0 10px #58E6FF"
                        }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* CTA Button & Mobile Trigger */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <Link
              to="/products"
              className="btn-primary desktop-cta-btn"
              style={{
                padding: "9px 18px",
                fontSize: "0.85rem",
                borderRadius: "10px",
                gap: "8px"
              }}
            >
              <Compass size={16} />
              <span>Explore Collection</span>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              style={{
                display: "none",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "rgba(17, 27, 53, 0.7)",
                border: "1px solid rgba(130, 180, 255, 0.25)",
                color: "#EAF3FF",
                cursor: "pointer"
              }}
              className="mobile-hamburger-btn"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 85,
            background: "rgba(3, 5, 11, 0.92)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            padding: "100px 24px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            animation: "fadeIn 0.25s ease"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                color: "var(--color-cyan)",
                textTransform: "uppercase",
                fontFamily: "var(--font-heading)",
                marginBottom: "8px"
              }}
            >
              Navigation
            </div>
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                style={({ isActive }) => ({
                  color: isActive ? "#58E6FF" : "#EAF3FF",
                  textDecoration: "none",
                  fontSize: "1.35rem",
                  fontFamily: "var(--font-heading)",
                  fontWeight: "600",
                  letterSpacing: "0.02em",
                  padding: "12px 16px",
                  borderRadius: "12px",
                  background: isActive ? "rgba(57, 169, 255, 0.12)" : "transparent",
                  border: isActive ? "1px solid rgba(88, 230, 255, 0.2)" : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between"
                })}
              >
                {link.name}
                <ChevronRight size={18} color="#58E6FF" opacity={0.7} />
              </NavLink>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Link
              to="/products"
              className="btn-primary"
              style={{ width: "100%", padding: "14px", justifyContent: "center" }}
            >
              <Compass size={18} />
              Explore All 14 Concept Products
            </Link>
            <div
              style={{
                textAlign: "center",
                fontSize: "0.76rem",
                color: "var(--color-muted-text)",
                marginTop: "10px"
              }}
            >
              ORBITAL — Beyond Earth. Beyond Ordinary.
            </div>
          </div>
        </div>
      )}

      {/* Responsive Styles Injection */}
      <style>{`
        @media (min-width: 820px) {
          .desktop-nav-menu {
            display: flex !important;
          }
          .mobile-hamburger-btn {
            display: none !important;
          }
        }
        @media (max-width: 819px) {
          .desktop-nav-menu {
            display: none !important;
          }
          .desktop-cta-btn {
            display: none !important;
          }
          .mobile-hamburger-btn {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
