import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  Sparkles,
  ArrowRight,
  Shield,
  Telescope,
  BookOpen,
  Atom,
  Flame,
  CheckCircle,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Six prioritized featured products
  const featuredProducts = [
    products.find((p) => p.id === "sky-orb"),
    products.find((p) => p.id === "gagan-x"),
    products.find((p) => p.id === "rohini-satellite"),
    products.find((p) => p.id === "chandra-rover"),
    products.find((p) => p.id === "jal-x-flask"),
    products.find((p) => p.id === "cosmos-encyclopedia")
  ].filter(Boolean);

  const signatureOrb = products.find((p) => p.id === "sky-orb");

  return (
    <div>
      {/* 1. HERO SECTION (Cinematic Two-Column Layout) */}
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "140px 0 80px",
          overflow: "hidden"
        }}
      >
        <div className="container-custom" style={{ width: "100%", position: "relative", zIndex: 10 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "48px",
              alignItems: "center"
            }}
          >
            {/* Left Column: Headings & Actions */}
            <div style={{ maxWidth: "580px" }}>
              <div className="eyebrow" style={{ marginBottom: "16px" }}>
                INDIAN-INSPIRED SPACE TECHNOLOGY
              </div>

              <h1
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  fontWeight: "800",
                  lineHeight: "1.1",
                  color: "#FFFFFF",
                  marginBottom: "20px",
                  letterSpacing: "-0.02em"
                }}
              >
                THE NEXT FRONTIER <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #58E6FF 0%, #39A9FF 50%, #8857FF 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                  }}
                >
                  IS YOURS.
                </span>
              </h1>

              <p
                style={{
                  fontSize: "1.1rem",
                  color: "var(--color-muted-text)",
                  lineHeight: "1.7",
                  marginBottom: "32px",
                  fontWeight: "400"
                }}
              >
                From miniature galaxies to next-generation exploration technology,
                discover extraordinary products inspired by humanity’s journey into the cosmos.
              </p>

              {/* Action Buttons */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                <Link to="/products" className="btn-primary" style={{ padding: "14px 28px" }}>
                  <Compass size={18} />
                  <span>Explore Products</span>
                </Link>

                <Link to="/mission" className="btn-secondary" style={{ padding: "14px 28px" }}>
                  <span>Discover Our Mission</span>
                  <ArrowRight size={18} />
                </Link>
              </div>

              {/* Trust & Heritage Bar */}
              <div
                style={{
                  marginTop: "48px",
                  paddingTop: "24px",
                  borderTop: "1px solid rgba(130, 180, 255, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  gap: "28px"
                }}
              >
                <div>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "#FFFFFF", fontFamily: "var(--font-heading)" }}>
                    14+
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-muted-text)", textTransform: "uppercase" }}>
                    Concept Prototypes
                  </div>
                </div>

                <div style={{ width: "1px", height: "32px", background: "rgba(130, 180, 255, 0.15)" }} />

                <div>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--color-cyan)", fontFamily: "var(--font-heading)" }}>
                    8K 3D
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-muted-text)", textTransform: "uppercase" }}>
                    Photorealistic Renders
                  </div>
                </div>

                <div style={{ width: "1px", height: "32px", background: "rgba(130, 180, 255, 0.15)" }} />

                <div>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--color-cosmic-violet)", fontFamily: "var(--font-heading)" }}>
                    100%
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-muted-text)", textTransform: "uppercase" }}>
                    Original Design
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Composition (SKY ORB + GAGAN-X Explorer) */}
            <div style={{ position: "relative" }}>
              {/* Outer atmospheric aura */}
              <div
                style={{
                  position: "absolute",
                  inset: "-20px",
                  background:
                    "radial-gradient(circle at 60% 50%, rgba(57, 169, 255, 0.15) 0%, rgba(136, 87, 255, 0.1) 40%, transparent 70%)",
                  filter: "blur(40px)",
                  zIndex: 0
                }}
              />

              {/* Main Glassmorphic Showcase Box */}
              <div
                className="glass-panel"
                style={{
                  position: "relative",
                  zIndex: 1,
                  padding: "16px",
                  borderRadius: "28px",
                  border: "1px solid rgba(130, 180, 255, 0.25)",
                  background: "rgba(8, 13, 27, 0.7)",
                  overflow: "hidden"
                }}
              >
                {/* Visual Composition Image */}
                <div
                  style={{
                    position: "relative",
                    borderRadius: "20px",
                    overflow: "hidden",
                    aspectRatio: "1 / 1",
                    background: "radial-gradient(circle at center, #0B1630 0%, #03050B 100%)"
                  }}
                >
                  <img
                    src="/assets/sky-orb.jpg"
                    alt="SKY ORB Signature Artifact"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                  />

                  {/* Floating Card Overlay: GAGAN-X Spacecraft preview */}
                  <div
                    className="glass-panel"
                    style={{
                      position: "absolute",
                      bottom: "16px",
                      right: "16px",
                      left: "16px",
                      padding: "14px 18px",
                      borderRadius: "16px",
                      background: "rgba(8, 13, 27, 0.85)",
                      border: "1px solid rgba(88, 230, 255, 0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <img
                        src="/assets/gagan-x.jpg"
                        alt="GAGAN-X Explorer Preview"
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "10px",
                          objectFit: "cover",
                          border: "1px solid rgba(130, 180, 255, 0.3)"
                        }}
                      />
                      <div>
                        <div
                          style={{
                            fontSize: "0.7rem",
                            color: "var(--color-cyan)",
                            fontFamily: "var(--font-heading)",
                            textTransform: "uppercase",
                            letterSpacing: "0.08em"
                          }}
                        >
                          Signature Ensemble
                        </div>
                        <div style={{ fontSize: "0.95rem", fontWeight: "700", color: "#FFFFFF" }}>
                          SKY ORB & GAGAN-X
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedProduct(signatureOrb)}
                      className="btn-primary"
                      style={{ padding: "8px 14px", fontSize: "0.78rem", borderRadius: "8px" }}
                    >
                      <span>Interactive View</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEDICATED SIGNATURE SPOTLIGHT: SKY ORB */}
      <section
        style={{
          padding: "80px 0",
          position: "relative",
          zIndex: 10
        }}
      >
        <div className="container-custom">
          <div
            className="glass-panel"
            style={{
              padding: "48px 36px",
              borderRadius: "28px",
              border: "1px solid rgba(88, 230, 255, 0.25)",
              background: "linear-gradient(135deg, rgba(11, 19, 38, 0.8) 0%, rgba(8, 13, 27, 0.95) 100%)",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(88, 230, 255, 0.1)"
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "40px",
                alignItems: "center"
              }}
            >
              <div>
                <div className="eyebrow" style={{ color: "var(--color-cyan)", marginBottom: "12px" }}>
                  SIGNATURE PIECE OF THE COLLECTION
                </div>
                <h2
                  style={{
                    fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                    color: "#FFFFFF",
                    lineHeight: "1.2",
                    marginBottom: "16px"
                  }}
                >
                  SKY ORB: A Universe in the Palm of Your Hand.
                </h2>
                <p
                  style={{
                    color: "#CBD7EC",
                    fontSize: "1.02rem",
                    lineHeight: "1.7",
                    marginBottom: "24px"
                  }}
                >
                  Engineered with 2.4 million laser micro-points suspended within bubble-free crown crystal.
                  Features an anatomically calibrated spiral Milky Way, central Sagittarius A* core, and a
                  micro-scale Solar System with individual orbital markers for Sun, Earth, Mars, Jupiter, and Saturn.
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                    gap: "14px",
                    marginBottom: "28px"
                  }}
                >
                  <div style={specBadgeStyle}>
                    <Sparkles size={16} color="var(--color-cyan)" />
                    <div>
                      <div style={{ fontSize: "0.72rem", color: "var(--color-muted-text)" }}>Resolution</div>
                      <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#FFFFFF" }}>2.4M Laser Etches</div>
                    </div>
                  </div>

                  <div style={specBadgeStyle}>
                    <Shield size={16} color="var(--color-cyan)" />
                    <div>
                      <div style={{ fontSize: "0.72rem", color: "var(--color-muted-text)" }}>Pedestal</div>
                      <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "#FFFFFF" }}>Grade-5 Titanium</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "14px" }}>
                  <button
                    onClick={() => setSelectedProduct(signatureOrb)}
                    className="btn-primary"
                    style={{ padding: "12px 24px" }}
                  >
                    <span>Launch Interactive Educational Map</span>
                    <Sparkles size={16} />
                  </button>
                </div>
              </div>

              {/* Large Image Showcase */}
              <div
                style={{
                  position: "relative",
                  borderRadius: "20px",
                  overflow: "hidden",
                  border: "1px solid rgba(130, 180, 255, 0.2)",
                  boxShadow: "0 15px 40px rgba(0, 0, 0, 0.6)"
                }}
              >
                <img
                  src="/assets/sky-orb.jpg"
                  alt="SKY ORB Signature Universe"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (Six Prioritized Artifacts) */}
      <section style={{ padding: "80px 0", position: "relative", zIndex: 10 }}>
        <div className="container-custom">
          {/* Header */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "20px",
              marginBottom: "44px"
            }}
          >
            <div>
              <div className="eyebrow" style={{ marginBottom: "8px" }}>
                CURATED SELECTION
              </div>
              <h2 style={{ fontSize: "2.2rem", color: "#FFFFFF", letterSpacing: "-0.01em" }}>
                Featured Showroom Artifacts
              </h2>
              <p style={{ color: "var(--color-muted-text)", fontSize: "0.95rem", marginTop: "6px" }}>
                Explore six standout space instruments, exploratory vehicles, and cosmic collectibles.
              </p>
            </div>

            <Link
              to="/products"
              className="btn-secondary"
              style={{ padding: "10px 20px", fontSize: "0.88rem", gap: "8px" }}
            >
              <span>View All 14 Products</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Product Grid: 3 columns on desktop, 2 on tablet, 1 on mobile */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "28px"
            }}
          >
            {featuredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onSelect={(p) => setSelectedProduct(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND STATEMENT & VALUE CARDS */}
      <section
        style={{
          padding: "100px 0",
          position: "relative",
          zIndex: 10,
          background: "linear-gradient(180deg, transparent 0%, rgba(8, 13, 27, 0.6) 50%, transparent 100%)"
        }}
      >
        <div className="container-custom">
          <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 60px" }}>
            <div className="eyebrow" style={{ justifyContent: "center", marginBottom: "12px" }}>
              PHILOSOPHY & VISION
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: "800",
                color: "#FFFFFF",
                letterSpacing: "-0.01em",
                marginBottom: "18px"
              }}
            >
              INSPIRED BY INDIA. <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #58E6FF, #8857FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}
              >
                BUILT FOR THE COSMOS.
              </span>
            </h2>
            <p
              style={{
                color: "var(--color-muted-text)",
                fontSize: "1.08rem",
                lineHeight: "1.8"
              }}
            >
              ORBITAL is a fictional space-inspired brand exploring the intersection of science, design,
              curiosity, and the future of human exploration. Rooted in India’s proud scientific heritage—from
              early sounding rockets to interplanetary lunar and solar voyages—we craft artifacts that bring the
              wonder of deep space into human hands.
            </p>
          </div>

          {/* 3 Core Value Cards (Innovation, Discovery, Knowledge) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "28px"
            }}
          >
            {/* Value Card 1: Innovation */}
            <div
              className="glass-card"
              style={{
                padding: "36px 28px",
                borderRadius: "22px",
                border: "1px solid rgba(88, 230, 255, 0.25)"
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: "rgba(88, 230, 255, 0.15)",
                  border: "1px solid rgba(88, 230, 255, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px"
                }}
              >
                <Flame size={28} color="var(--color-cyan)" />
              </div>
              <h3 style={{ fontSize: "1.35rem", color: "#FFFFFF", marginBottom: "12px" }}>
                Innovation
              </h3>
              <p style={{ color: "var(--color-muted-text)", fontSize: "0.92rem", lineHeight: "1.65" }}>
                Fusing aerospace-grade metallurgy, volumetric laser micro-optics, and ergonomic industrial
                design to turn speculative space exploration concepts into tangible physical wonders.
              </p>
            </div>

            {/* Value Card 2: Discovery */}
            <div
              className="glass-card"
              style={{
                padding: "36px 28px",
                borderRadius: "22px",
                border: "1px solid rgba(57, 169, 255, 0.25)"
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: "rgba(57, 169, 255, 0.15)",
                  border: "1px solid rgba(57, 169, 255, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px"
                }}
              >
                <Telescope size={28} color="#39A9FF" />
              </div>
              <h3 style={{ fontSize: "1.35rem", color: "#FFFFFF", marginBottom: "12px" }}>
                Discovery
              </h3>
              <p style={{ color: "var(--color-muted-text)", fontSize: "0.92rem", lineHeight: "1.65" }}>
                Inspired by humankind's perennial quest to pierce the veil of the unknown—from lunar craters
                to interstellar exoplanets—encouraging future scientists and explorers to look up.
              </p>
            </div>

            {/* Value Card 3: Knowledge */}
            <div
              className="glass-card"
              style={{
                padding: "36px 28px",
                borderRadius: "22px",
                border: "1px solid rgba(136, 87, 255, 0.25)"
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: "rgba(136, 87, 255, 0.15)",
                  border: "1px solid rgba(136, 87, 255, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px"
                }}
              >
                <BookOpen size={28} color="#8857FF" />
              </div>
              <h3 style={{ fontSize: "1.35rem", color: "#FFFFFF", marginBottom: "12px" }}>
                Knowledge
              </h3>
              <p style={{ color: "var(--color-muted-text)", fontSize: "0.92rem", lineHeight: "1.65" }}>
                Bridging astrophysics, planetary science, and public education through rigorous educational
                visualizations such as the COSMOS Encyclopedia and interactive celestial models.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION STRIP */}
      <section style={{ padding: "60px 0 20px", position: "relative", zIndex: 10 }}>
        <div className="container-custom">
          <div
            className="glass-panel"
            style={{
              padding: "44px 36px",
              borderRadius: "24px",
              border: "1px solid rgba(130, 180, 255, 0.22)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
              background: "linear-gradient(90deg, rgba(17, 27, 53, 0.7) 0%, rgba(8, 13, 27, 0.9) 100%)"
            }}
          >
            <div>
              <h3 style={{ fontSize: "1.6rem", color: "#FFFFFF", marginBottom: "8px" }}>
                Ready to explore the full catalogue?
              </h3>
              <p style={{ color: "var(--color-muted-text)", fontSize: "0.95rem" }}>
                Browse all 14 conceptual space technologies, filter by category, and inspect detailed telemetry.
              </p>
            </div>

            <div style={{ display: "flex", gap: "14px" }}>
              <Link to="/products" className="btn-primary" style={{ padding: "12px 24px" }}>
                <span>Launch Catalogue</span>
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          allProducts={products}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />
      )}
    </div>
  );
}

const specBadgeStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 14px",
  borderRadius: "12px",
  background: "rgba(11, 19, 38, 0.7)",
  border: "1px solid rgba(130, 180, 255, 0.15)"
};
