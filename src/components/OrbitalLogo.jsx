import React from "react";
import { Link } from "react-router-dom";

export default function OrbitalLogo({ showTagline = false, size = "md" }) {
  const isLarge = size === "lg";
  const iconSize = isLarge ? 42 : 32;

  return (
    <Link
      to="/"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "12px",
        textDecoration: "none",
        color: "inherit"
      }}
      aria-label="ORBITAL Home"
    >
      {/* Original SVG Emblem */}
      <div
        style={{
          width: `${iconSize}px`,
          height: `${iconSize}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative"
        }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%", overflow: "visible" }}
        >
          <defs>
            <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#58E6FF" />
              <stop offset="50%" stopColor="#39A9FF" />
              <stop offset="100%" stopColor="#8857FF" />
            </linearGradient>
            <linearGradient id="coreGrad" x1="20%" y1="20%" x2="80%" y2="80%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#58E6FF" />
              <stop offset="100%" stopColor="#2062FF" />
            </linearGradient>
            <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Faint Guide Ring */}
          <circle
            cx="50"
            cy="50"
            r="38"
            stroke="rgba(88, 230, 255, 0.12)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Tilted Elliptical Orbital Ring */}
          <ellipse
            cx="50"
            cy="50"
            rx="44"
            ry="18"
            transform="rotate(-26 50 50)"
            stroke="url(#orbitGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#glowEffect)"
          />

          {/* Subtle Trajectory Dash Vector */}
          <path
            d="M 12 70 Q 50 30 88 40"
            stroke="rgba(136, 87, 255, 0.45)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Central Planet Sphere */}
          <circle
            cx="50"
            cy="50"
            r="12"
            fill="url(#coreGrad)"
            filter="url(#glowEffect)"
          />

          {/* Orbiting Tiny Celestial Satellite Node */}
          <circle
            cx="80"
            cy="36"
            r="4.2"
            fill="#FFFFFF"
            stroke="#58E6FF"
            strokeWidth="1.5"
            filter="url(#glowEffect)"
          />
        </svg>
      </div>

      {/* Brand Wordmark & Typography */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: isLarge ? "1.6rem" : "1.25rem",
            fontWeight: "800",
            letterSpacing: "0.26em",
            color: "#FFFFFF",
            lineHeight: 1.1,
            textTransform: "uppercase"
          }}
        >
          ORBITAL
        </span>
        {showTagline && (
          <span
            style={{
              fontSize: "0.68rem",
              letterSpacing: "0.14em",
              color: "var(--color-cyan)",
              fontFamily: "var(--font-heading)",
              textTransform: "uppercase",
              marginTop: "2px",
              opacity: 0.9
            }}
          >
            Beyond Earth. Beyond Ordinary.
          </span>
        )}
      </div>
    </Link>
  );
}
