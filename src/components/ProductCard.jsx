import React, { useState } from "react";
import { ArrowRight, Star, Sparkles, Eye } from "lucide-react";

export default function ProductCard({ product, onSelect }) {
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const imageSrc = imgError ? product.fallbackImage : product.image;

  return (
    <div
      className="glass-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
        height: "100%",
        cursor: "pointer"
      }}
      onClick={() => onSelect(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(product);
        }
      }}
      aria-label={`View details for ${product.name}`}
    >
      {/* Top Image Section (approx 62% height dominance) */}
      <div
        style={{
          position: "relative",
          width: "100%",
          paddingTop: "68%", // consistent 4:3 / 16:10 spacious image ratio
          overflow: "hidden",
          background: "radial-gradient(circle at center, #0B1327 0%, #03050B 100%)",
          borderBottom: "1px solid rgba(130, 180, 255, 0.12)"
        }}
      >
        <img
          src={imageSrc}
          alt={product.name}
          onError={() => setImgError(true)}
          loading="lazy"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: isHovered ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
            filter: "brightness(0.96) contrast(1.05)"
          }}
        />

        {/* Ambient Dark Gradient Vignette for Contrast */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(3, 5, 11, 0.35) 0%, transparent 40%, rgba(8, 13, 27, 0.85) 100%)",
            pointerEvents: "none"
          }}
        />

        {/* Badges on Image */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            zIndex: 2
          }}
        >
          {product.badge && (
            <span
              style={{
                padding: "4px 10px",
                borderRadius: "6px",
                fontSize: "0.7rem",
                fontFamily: "var(--font-heading)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                fontWeight: "600",
                background: "rgba(3, 5, 11, 0.85)",
                color: "#58E6FF",
                border: "1px solid rgba(88, 230, 255, 0.3)",
                backdropFilter: "blur(8px)"
              }}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Category Pill on Image Bottom Right */}
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            right: "12px",
            zIndex: 2,
            padding: "3px 9px",
            borderRadius: "6px",
            background: "rgba(8, 13, 27, 0.85)",
            border: "1px solid rgba(130, 180, 255, 0.2)",
            fontSize: "0.68rem",
            color: "var(--color-muted-text)",
            fontFamily: "var(--font-heading)",
            textTransform: "uppercase",
            letterSpacing: "0.08em"
          }}
        >
          {product.category}
        </div>
      </div>

      {/* Card Content Section */}
      <div
        style={{
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          justifyContent: "space-between",
          gap: "14px"
        }}
      >
        <div>
          {/* Header Row: Title & Rating */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "8px",
              marginBottom: "6px"
            }}
          >
            <h3
              style={{
                fontSize: "1.15rem",
                color: "#FFFFFF",
                letterSpacing: "0.02em",
                fontWeight: "700",
                lineHeight: "1.3"
              }}
            >
              {product.name}
            </h3>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "0.76rem",
                color: "#FFD058",
                flexShrink: 0
              }}
            >
              <Star size={12} fill="#FFD058" />
              <span>{product.rating}</span>
            </div>
          </div>

          {/* Short Description */}
          <p
            style={{
              color: "var(--color-muted-text)",
              fontSize: "0.85rem",
              lineHeight: "1.5",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden"
            }}
          >
            {product.shortDescription}
          </p>
        </div>

        {/* Revealed Detail on Hover */}
        <div
          style={{
            maxHeight: isHovered ? "40px" : "0px",
            opacity: isHovered ? 1 : 0,
            overflow: "hidden",
            transition: "all 0.3s ease",
            fontSize: "0.75rem",
            color: "var(--color-cyan)",
            fontFamily: "var(--font-heading)",
            display: "flex",
            alignItems: "center",
            gap: "6px"
          }}
        >
          <Sparkles size={12} />
          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {product.materials.split(",")[0]}
          </span>
        </div>

        {/* Footer Row: Concept Price & Discover Button */}
        <div
          style={{
            borderTop: "1px solid rgba(130, 180, 255, 0.12)",
            paddingTop: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px"
          }}
        >
          <div>
            <div
              style={{
                fontSize: "0.68rem",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--color-muted-text)",
                fontFamily: "var(--font-heading)"
              }}
            >
              Concept Price
            </div>
            <div
              style={{
                fontSize: "1.05rem",
                fontWeight: "700",
                color: "#FFFFFF",
                fontFamily: "var(--font-heading)"
              }}
            >
              {product.conceptPrice}
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            className="btn-secondary"
            style={{
              padding: "8px 14px",
              fontSize: "0.82rem",
              borderRadius: "8px",
              gap: "6px"
            }}
            aria-label={`Discover ${product.name}`}
          >
            <span>Discover</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
