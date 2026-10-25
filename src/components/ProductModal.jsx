import React, { useState, useEffect } from "react";
import { X, ArrowLeft, Star, ShieldCheck, Sparkles, ChevronRight, Layers, Tag, Info } from "lucide-react";
import SkyOrbViewer from "./SkyOrbViewer";
import CosmosBookPreview from "./CosmosBookPreview";
import TechnicalSpecsView from "./TechnicalSpecsView";

export default function ProductModal({ product, onClose, allProducts, onSelectProduct }) {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview' | 'specs' | 'interactive'
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    // Reset tab when product changes
    setActiveTab(product.id === "sky-orb" ? "interactive" : "overview");
    setImgError(false);

    // Escape key listener
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden"; // lock background scroll

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [product, onClose]);

  if (!product) return null;

  const imageSrc = imgError ? product.fallbackImage : product.image;

  // Related products from same category or fallback to other featured products
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .filter((p) => p.category === product.category || p.isFeatured)
    .slice(0, 3);

  const hasSpecialInteractive =
    product.id === "sky-orb" ||
    product.id === "cosmos-encyclopedia" ||
    product.id === "chandra-rover" ||
    product.id === "gagan-x" ||
    product.id === "jal-x-flask";

  const getInteractiveTabLabel = () => {
    if (product.id === "sky-orb") return "Celestial Volumetric Map";
    if (product.id === "cosmos-encyclopedia") return "Interior Spreads Preview";
    if (product.id === "chandra-rover" || product.id === "gagan-x") return "Engineering Telemetry";
    if (product.id === "jal-x-flask") return "Material Science Architecture";
    return "Interactive Features";
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        background: "rgba(3, 5, 11, 0.85)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        animation: "fadeIn 0.25s ease"
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="glass-panel"
        style={{
          width: "100%",
          maxWidth: "1060px",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "24px",
          border: "1px solid rgba(130, 180, 255, 0.25)",
          background: "rgba(8, 13, 27, 0.92)",
          boxShadow: "0 25px 60px rgba(0, 0, 0, 0.7), 0 0 40px rgba(57, 169, 255, 0.15)",
          padding: "28px"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "20px",
            borderBottom: "1px solid rgba(130, 180, 255, 0.12)",
            paddingBottom: "14px"
          }}
        >
          <button
            onClick={onClose}
            className="btn-secondary"
            style={{
              padding: "7px 14px",
              fontSize: "0.82rem",
              borderRadius: "8px",
              gap: "6px"
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Collection</span>
          </button>

          <button
            onClick={onClose}
            aria-label="Close product modal"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "rgba(17, 27, 53, 0.7)",
              border: "1px solid rgba(130, 180, 255, 0.2)",
              color: "#EAF3FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Product Hero Grid (Large Image + Vital Information) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
            alignItems: "start"
          }}
        >
          {/* Main Showcase Image */}
          <div
            style={{
              position: "relative",
              borderRadius: "20px",
              overflow: "hidden",
              border: "1px solid rgba(130, 180, 255, 0.2)",
              background: "radial-gradient(circle at center, #0B1630 0%, #03050B 100%)",
              aspectRatio: "1 / 1"
            }}
          >
            <img
              src={imageSrc}
              alt={product.name}
              onError={() => setImgError(true)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            />
            {product.badge && (
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  padding: "6px 14px",
                  borderRadius: "8px",
                  background: "rgba(3, 5, 11, 0.85)",
                  border: "1px solid rgba(88, 230, 255, 0.3)",
                  backdropFilter: "blur(10px)",
                  fontSize: "0.78rem",
                  fontFamily: "var(--font-heading)",
                  color: "var(--color-cyan)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em"
                }}
              >
                {product.badge}
              </div>
            )}
          </div>

          {/* Product Header & Pricing */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: "6px" }}>
                {product.category}
              </div>
              <h2
                id="modal-product-title"
                style={{
                  fontSize: "2rem",
                  color: "#FFFFFF",
                  lineHeight: "1.2",
                  marginBottom: "8px"
                }}
              >
                {product.name}
              </h2>
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--color-cyan)",
                  fontFamily: "var(--font-heading)",
                  lineHeight: "1.4"
                }}
              >
                {product.tagline}
              </p>
            </div>

            {/* Price & Rating Badge Bar */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "14px",
                padding: "16px 20px",
                borderRadius: "14px",
                background: "rgba(11, 19, 38, 0.6)",
                border: "1px solid rgba(130, 180, 255, 0.15)"
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "0.72rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "var(--color-muted-text)",
                    fontFamily: "var(--font-heading)"
                  }}
                >
                  Concept Price (Demonstration)
                </div>
                <div
                  style={{
                    fontSize: "1.6rem",
                    fontWeight: "800",
                    color: "#FFFFFF",
                    fontFamily: "var(--font-heading)"
                  }}
                >
                  {product.conceptPrice}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  background: "rgba(255, 208, 88, 0.12)",
                  border: "1px solid rgba(255, 208, 88, 0.3)",
                  fontSize: "0.85rem",
                  color: "#FFD058"
                }}
              >
                <Star size={16} fill="#FFD058" />
                <span style={{ fontWeight: "700" }}>{product.rating}</span>
                <span style={{ color: "var(--color-muted-text)", fontSize: "0.75rem" }}>
                  ({product.reviewsCount} reviews)
                </span>
              </div>
            </div>

            {/* Full Product Narrative */}
            <p
              style={{
                color: "#CBD7EC",
                fontSize: "0.95rem",
                lineHeight: "1.7"
              }}
            >
              {product.fullDescription}
            </p>

            {/* Quick Dimensions & Materials */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "10px",
                fontSize: "0.82rem",
                borderTop: "1px solid rgba(130, 180, 255, 0.12)",
                paddingTop: "14px"
              }}
            >
              <div>
                <span style={{ color: "var(--color-muted-text)" }}>Materials: </span>
                <strong style={{ color: "#EAF3FF" }}>{product.materials}</strong>
              </div>
              <div>
                <span style={{ color: "var(--color-muted-text)" }}>Dimensions: </span>
                <strong style={{ color: "#EAF3FF" }}>{product.dimensions}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Controls for In-Depth Information */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            borderBottom: "1px solid rgba(130, 180, 255, 0.15)",
            marginTop: "32px",
            paddingBottom: "12px"
          }}
        >
          {hasSpecialInteractive && (
            <button
              onClick={() => setActiveTab("interactive")}
              style={{
                padding: "8px 18px",
                borderRadius: "10px",
                fontSize: "0.88rem",
                fontFamily: "var(--font-heading)",
                fontWeight: "600",
                cursor: "pointer",
                background:
                  activeTab === "interactive"
                    ? "rgba(88, 230, 255, 0.2)"
                    : "rgba(17, 27, 53, 0.4)",
                color: activeTab === "interactive" ? "var(--color-cyan)" : "var(--color-muted-text)",
                border:
                  activeTab === "interactive"
                    ? "1px solid var(--color-cyan)"
                    : "1px solid rgba(130, 180, 255, 0.12)"
              }}
            >
              ★ {getInteractiveTabLabel()}
            </button>
          )}

          <button
            onClick={() => setActiveTab("overview")}
            style={{
              padding: "8px 18px",
              borderRadius: "10px",
              fontSize: "0.88rem",
              fontFamily: "var(--font-heading)",
              fontWeight: "600",
              cursor: "pointer",
              background:
                activeTab === "overview"
                  ? "rgba(57, 169, 255, 0.2)"
                  : "rgba(17, 27, 53, 0.4)",
              color: activeTab === "overview" ? "#FFFFFF" : "var(--color-muted-text)",
              border:
                activeTab === "overview"
                  ? "1px solid #39A9FF"
                  : "1px solid rgba(130, 180, 255, 0.12)"
            }}
          >
            Design Features
          </button>

          <button
            onClick={() => setActiveTab("specs")}
            style={{
              padding: "8px 18px",
              borderRadius: "10px",
              fontSize: "0.88rem",
              fontFamily: "var(--font-heading)",
              fontWeight: "600",
              cursor: "pointer",
              background:
                activeTab === "specs"
                  ? "rgba(57, 169, 255, 0.2)"
                  : "rgba(17, 27, 53, 0.4)",
              color: activeTab === "specs" ? "#FFFFFF" : "var(--color-muted-text)",
              border:
                activeTab === "specs"
                  ? "1px solid #39A9FF"
                  : "1px solid rgba(130, 180, 255, 0.12)"
            }}
          >
            Technical Specifications
          </button>
        </div>

        {/* Tab Body */}
        {activeTab === "interactive" && (
          <div>
            {product.id === "sky-orb" && (
              <SkyOrbViewer educationalData={product.educationalData} />
            )}
            {product.id === "cosmos-encyclopedia" && (
              <CosmosBookPreview bookPreview={product.bookPreview} />
            )}
            {(product.id === "chandra-rover" ||
              product.id === "gagan-x" ||
              product.id === "jal-x-flask") && (
              <TechnicalSpecsView product={product} />
            )}
          </div>
        )}

        {activeTab === "overview" && (
          <div style={{ marginTop: "24px" }}>
            <h4 style={{ fontSize: "1.15rem", color: "#FFFFFF", marginBottom: "14px" }}>
              Key Conceptual Innovations & Design Elements
            </h4>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "14px"
              }}
            >
              {product.features.map((feat, i) => (
                <div
                  key={i}
                  style={{
                    padding: "16px",
                    borderRadius: "14px",
                    background: "rgba(11, 19, 38, 0.6)",
                    border: "1px solid rgba(130, 180, 255, 0.12)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px"
                  }}
                >
                  <Sparkles size={16} color="var(--color-cyan)" style={{ flexShrink: 0, marginTop: "3px" }} />
                  <span style={{ fontSize: "0.88rem", color: "#DDE7F7", lineHeight: "1.5" }}>
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "specs" && (
          <div style={{ marginTop: "24px" }}>
            <h4 style={{ fontSize: "1.15rem", color: "#FFFFFF", marginBottom: "14px" }}>
              Comprehensive Specification Table
            </h4>
            <div
              style={{
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid rgba(130, 180, 255, 0.15)",
                background: "rgba(11, 19, 38, 0.6)"
              }}
            >
              {Object.entries(product.specs).map(([key, val], idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "14px 20px",
                    borderBottom:
                      idx < Object.entries(product.specs).length - 1
                        ? "1px solid rgba(130, 180, 255, 0.08)"
                        : "none",
                    background: idx % 2 === 0 ? "rgba(15, 24, 45, 0.3)" : "transparent",
                    fontSize: "0.86rem"
                  }}
                >
                  <span style={{ color: "var(--color-cyan)", fontFamily: "var(--font-heading)" }}>
                    {key}
                  </span>
                  <span style={{ color: "#FFFFFF", fontWeight: "600", textAlign: "right" }}>
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: "40px", borderTop: "1px solid rgba(130, 180, 255, 0.15)", paddingTop: "24px" }}>
            <h4
              style={{
                fontSize: "1.1rem",
                color: "#FFFFFF",
                marginBottom: "16px",
                letterSpacing: "0.02em"
              }}
            >
              Explore Related Concepts
            </h4>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px"
              }}
            >
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => onSelectProduct(rel)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "12px 14px",
                    borderRadius: "14px",
                    background: "rgba(11, 19, 38, 0.6)",
                    border: "1px solid rgba(130, 180, 255, 0.15)",
                    cursor: "pointer",
                    transition: "all 0.2s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-cyan)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(130, 180, 255, 0.15)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <img
                    src={rel.image}
                    alt={rel.name}
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "10px",
                      objectFit: "cover"
                    }}
                  />
                  <div style={{ flexGrow: 1, overflow: "hidden" }}>
                    <div
                      style={{
                        fontSize: "0.88rem",
                        fontWeight: "700",
                        color: "#FFFFFF",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                      }}
                    >
                      {rel.name}
                    </div>
                    <div style={{ fontSize: "0.74rem", color: "var(--color-cyan)" }}>
                      {rel.conceptPrice}
                    </div>
                  </div>
                  <ChevronRight size={16} color="var(--color-muted-text)" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
