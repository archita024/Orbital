import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Globe, Shield, Sparkles } from "lucide-react";
import OrbitalLogo from "./OrbitalLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid rgba(130, 180, 255, 0.14)",
        background: "linear-gradient(180deg, rgba(8, 13, 27, 0.4) 0%, rgba(3, 5, 11, 0.95) 100%)",
        padding: "70px 0 35px",
        position: "relative",
        marginTop: "100px",
        zIndex: 10
      }}
    >
      <div className="container-custom">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "40px",
            marginBottom: "50px"
          }}
        >
          {/* Column 1: Brand & Tagline */}
          <div style={{ maxWidth: "340px" }}>
            <OrbitalLogo showTagline={true} size="lg" />
            <p
              style={{
                color: "var(--color-muted-text)",
                fontSize: "0.9rem",
                marginTop: "16px",
                lineHeight: "1.7"
              }}
            >
              A conceptual Indian-inspired space exploration and scientific collectibles brand.
              Bridging the wonder of the cosmos and advanced luxury industrial design.
            </p>
            <div
              style={{
                marginTop: "20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 14px",
                borderRadius: "999px",
                background: "rgba(88, 230, 255, 0.08)",
                border: "1px solid rgba(88, 230, 255, 0.2)",
                fontSize: "0.75rem",
                color: "var(--color-cyan)",
                fontFamily: "var(--font-heading)"
              }}
            >
              <Sparkles size={14} />
              <span>Inspired by Indian Space Heritage</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4
              style={{
                fontSize: "0.95rem",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#FFFFFF",
                marginBottom: "18px"
              }}
            >
              Exploration
            </h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { name: "Home Showroom", path: "/" },
                { name: "Product Catalogue (14 Concepts)", path: "/products" },
                { name: "Our Mission & Heritage", path: "/mission" },
                { name: "Meet the Developers", path: "/contact" },
                { name: "SKY ORB Interactive View", path: "/products?id=sky-orb" }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    style={{
                      color: "var(--color-muted-text)",
                      textDecoration: "none",
                      fontSize: "0.88rem",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "color 0.2s"
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#58E6FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted-text)")}
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Categories */}
          <div>
            <h4
              style={{
                fontSize: "0.95rem",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#FFFFFF",
                marginBottom: "18px"
              }}
            >
              Featured Categories
            </h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { name: "Cosmic Collectibles", cat: "Cosmic Collectibles" },
                { name: "Interplanetary Spacecraft", cat: "Spacecraft" },
                { name: "Planetary Exploration", cat: "Planetary Exploration" },
                { name: "Astronaut Essentials", cat: "Astronaut Essentials" },
                { name: "Satellite Technology", cat: "Satellite Technology" },
                { name: "Space Education & Books", cat: "Space Education" }
              ].map((cat, idx) => (
                <li key={idx}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.cat)}`}
                    style={{
                      color: "var(--color-muted-text)",
                      textDecoration: "none",
                      fontSize: "0.88rem",
                      transition: "color 0.2s"
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#58E6FF")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted-text)")}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Student Project & Academic Notice */}
          <div>
            <h4
              style={{
                fontSize: "0.95rem",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#FFFFFF",
                marginBottom: "18px"
              }}
            >
              Academic Project
            </h4>
            <p
              style={{
                color: "var(--color-muted-text)",
                fontSize: "0.84rem",
                lineHeight: "1.65",
                marginBottom: "14px"
              }}
            >
              ORBITAL is an academic college group project crafted by Archita Sablok, Ananya Yadav, and Anushka Nagar.
            </p>
            <div
              style={{
                padding: "12px 14px",
                borderRadius: "12px",
                background: "rgba(17, 27, 53, 0.4)",
                border: "1px solid rgba(130, 180, 255, 0.15)",
                fontSize: "0.78rem",
                color: "#A7B4CC",
                lineHeight: "1.5"
              }}
            >
              <strong style={{ color: "var(--color-cyan)" }}>Notice:</strong> All products, specifications, and prices are conceptual models designed solely for presentation purposes.
            </div>
          </div>
        </div>

        {/* Bottom Line Bar */}
        <div
          style={{
            borderTop: "1px solid rgba(130, 180, 255, 0.1)",
            paddingTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            fontSize: "0.8rem",
            color: "var(--color-muted-text)"
          }}
        >
          <div>
            © {currentYear} ORBITAL Concept Labs. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: "24px" }}>
            <span>Archita Sablok</span>
            <span>•</span>
            <span>Ananya Yadav</span>
            <span>•</span>
            <span>Anushka Nagar</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
