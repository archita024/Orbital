import React, { useState } from "react";
import { BookOpen, Sparkles, Compass, CheckCircle2, ChevronRight, Layers } from "lucide-react";

export default function CosmosBookPreview({ bookPreview }) {
  const [activeSpread, setActiveSpread] = useState(0);

  const spreads = [
    {
      id: "cover",
      tag: "Archival Hardcover Presentation",
      title: "COSMOS: An Encyclopedia of the Universe",
      subtitle: "Deluxe Woven Bookcloth with Silver & Cyan Foil Stamping",
      summary:
        "The exterior features high-density midnight navy buckram cloth embossed with an iridescent spiral galaxy and delicate celestial coordinate lines.",
      features: [
        "Multi-layer hot foil stamping in sterling silver and cyan foil",
        "Smyth-sewn lay-flat binding with 480 archival FSC art pages",
        "Double silk bookmark ribbons in stellar gold and cosmic cyan"
      ],
      illustrationTitle: "Cover Typography & Debossed Galaxy Emblem",
      bgGradient: "linear-gradient(135deg, #080D1B 0%, #111B35 50%, #03050B 100%)",
      accent: "#58E6FF"
    },
    {
      id: "solar-system",
      tag: "Spread 01: Chapter 1",
      title: "The Scale & Architecture of the Solar System",
      subtitle: "1.2-Meter Panoramic Fold-Out Architectural Chart",
      summary:
        "Illustrating the logarithmic scale distances from the Sun outward past Neptune into the Kuiper Belt and the distant Oort Cloud.",
      features: [
        "True-color planetary compositions rendered from space-probe imagery",
        "Gravitational resonance charts between the Jovian moons",
        "Historical timeline of human lunar and planetary landings"
      ],
      illustrationTitle: "Fold-out Celestial Cartography & Orbital Mechanics",
      bgGradient: "linear-gradient(135deg, #0B1630 0%, #15254D 50%, #080D1B 100%)",
      accent: "#39A9FF"
    },
    {
      id: "stellar-cycle",
      tag: "Spread 02: Chapter 2",
      title: "The Life Cycle of Stars: From Nebula to Singularity",
      subtitle: "Volumetric Infographics on Stellar Evolution & Nucleosynthesis",
      summary:
        "Trace the 10-billion-year destiny of stars: molecular cloud collapse, main-sequence nuclear fusion, red giants, planetary nebulae, neutron stars, and supernovae.",
      features: [
        "Periodic table highlighting the cosmic origin of every element",
        "Supernova remnant Chandra X-Ray / James Webb infrared overlays",
        "Pulsar lighthouse beam geometry and magnetic field topologies"
      ],
      illustrationTitle: "Stellar Nucleosynthesis & Supernova Remnants",
      bgGradient: "linear-gradient(135deg, #1C0F38 0%, #2A1752 50%, #080D1B 100%)",
      accent: "#8857FF"
    },
    {
      id: "black-holes",
      tag: "Spread 03: Chapter 3",
      title: "The Anatomy of a Black Hole & Spacetime Curvature",
      subtitle: "General Relativity Isometric Analysis",
      summary:
        "A rigorous visual exploration of event horizons, photon spheres, relativistic relativistic Doppler beaming, and the Ergosphere of spinning Kerr black holes.",
      features: [
        "Gravitational lensing diagram illustrating light bending around the singularity",
        "Event Horizon Telescope (EHT) interferometry reconstruction guide",
        "Hawking radiation and quantum entanglement near the boundary"
      ],
      illustrationTitle: "Relativistic Ray-Tracing & Event Horizon Geometry",
      bgGradient: "linear-gradient(135deg, #03050B 0%, #0D162B 50%, #190E33 100%)",
      accent: "#58E6FF"
    },
    {
      id: "indian-space",
      tag: "Spread 04: Chapter 4",
      title: "The Indian Cosmic Odyssey: From Thumba to Deep Space",
      subtitle: "Special Commemorative Historical Section",
      summary:
        "An inspiring illustrated narrative celebrating India's space pioneers: Dr. Vikram Sarabhai, Dr. Satish Dhawan, Dr. APJ Abdul Kalam, and historic milestones like Aryabhata, SLV-3, PSLV, Chandrayaan, Mangalyaan, Aditya-L1, and the Gaganyaan human spaceflight mission.",
      features: [
        "Archival blueprint recreations of India's sounding rockets and launch systems",
        "Lunar south pole regolith analysis map from Chandrayaan-3",
        "Solar coronagraph science data visualizations from the Aditya-L1 Lagrange point"
      ],
      illustrationTitle: "India's Space Exploration Milestones & Scientific Instruments",
      bgGradient: "linear-gradient(135deg, #07172B 0%, #0E2849 50%, #03050B 100%)",
      accent: "#FF9933"
    }
  ];

  const current = spreads[activeSpread];

  return (
    <div
      className="glass-panel"
      style={{
        padding: "26px",
        borderRadius: "20px",
        border: "1px solid rgba(136, 87, 255, 0.25)",
        background: "rgba(8, 13, 27, 0.8)",
        marginTop: "24px"
      }}
    >
      {/* Title Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "20px",
          borderBottom: "1px solid rgba(130, 180, 255, 0.15)",
          paddingBottom: "14px"
        }}
      >
        <div>
          <div className="eyebrow" style={{ color: "var(--color-cosmic-violet)" }}>
            STANDOUT EDUCATIONAL ARTIFACT
          </div>
          <h3 style={{ fontSize: "1.25rem", color: "#FFFFFF", marginTop: "4px" }}>
            COSMOS Encyclopedia: Interior Spreads & Architecture
          </h3>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "5px 12px",
            borderRadius: "8px",
            background: "rgba(136, 87, 255, 0.15)",
            border: "1px solid rgba(136, 87, 255, 0.3)",
            fontSize: "0.78rem",
            color: "#D0BAFF",
            fontFamily: "var(--font-heading)"
          }}
        >
          <BookOpen size={14} />
          <span>480 Smyth-Sewn Archival Pages</span>
        </div>
      </div>

      {/* Spread Navigation Tabs */}
      <div
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "8px",
          paddingBottom: "12px",
          marginBottom: "20px"
        }}
      >
        {spreads.map((spread, idx) => (
          <button
            key={spread.id}
            onClick={() => setActiveSpread(idx)}
            style={{
              padding: "8px 16px",
              borderRadius: "10px",
              fontSize: "0.82rem",
              fontFamily: "var(--font-heading)",
              whiteSpace: "nowrap",
              cursor: "pointer",
              background:
                activeSpread === idx
                  ? "rgba(136, 87, 255, 0.25)"
                  : "rgba(17, 27, 53, 0.5)",
              color: activeSpread === idx ? "#FFFFFF" : "var(--color-muted-text)",
              border:
                activeSpread === idx
                  ? "1px solid var(--color-cosmic-violet)"
                  : "1px solid rgba(130, 180, 255, 0.12)",
              transition: "all 0.2s"
            }}
          >
            {spread.tag}
          </button>
        ))}
      </div>

      {/* Spread Display Canvas */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: "24px",
          alignItems: "stretch"
        }}
      >
        {/* Visual Book Spread Representation */}
        <div
          style={{
            borderRadius: "16px",
            background: current.bgGradient,
            border: `1px solid ${current.accent}33`,
            padding: "24px",
            boxShadow: "inset 0 0 50px rgba(0,0,0,0.7), 0 10px 30px rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: "280px",
            position: "relative",
            overflow: "hidden"
          }}
        >
          {/* Subtle Page Center Spine crease simulation */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: "50%",
              width: "2px",
              background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(0,0,0,0.6))",
              pointerEvents: "none"
            }}
          />

          <div>
            <div
              style={{
                fontSize: "0.72rem",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: current.accent,
                fontFamily: "var(--font-heading)",
                marginBottom: "6px"
              }}
            >
              {current.illustrationTitle}
            </div>
            <h4 style={{ fontSize: "1.2rem", color: "#FFFFFF", marginBottom: "8px" }}>
              {current.title}
            </h4>
            <div
              style={{
                fontSize: "0.82rem",
                color: "var(--color-cyan)",
                fontFamily: "var(--font-heading)",
                marginBottom: "14px"
              }}
            >
              {current.subtitle}
            </div>
            <p
              style={{
                color: "#CBD7EC",
                fontSize: "0.88rem",
                lineHeight: "1.65"
              }}
            >
              {current.summary}
            </p>
          </div>

          <div
            style={{
              marginTop: "20px",
              paddingTop: "14px",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "0.75rem",
              color: "var(--color-muted-text)"
            }}
          >
            <span>ORBITAL Curated Edition</span>
            <span style={{ fontFamily: "monospace" }}>ISBN 978-0-ORBITAL-2026</span>
          </div>
        </div>

        {/* Detailed Breakdown List */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "14px" }}>
          <h4 style={{ fontSize: "1.05rem", color: "#FFFFFF" }}>
            Included Spread Highlights & Educational Value
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {current.features.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  background: "rgba(11, 19, 38, 0.6)",
                  border: "1px solid rgba(130, 180, 255, 0.12)"
                }}
              >
                <CheckCircle2 size={16} color={current.accent} style={{ flexShrink: 0, marginTop: "2px" }} />
                <span style={{ fontSize: "0.86rem", color: "#EAF3FF", lineHeight: "1.5" }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
