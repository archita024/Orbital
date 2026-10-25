import React, { useState } from "react";
import { Sparkles, Eye, Info, Compass, Layers, Globe } from "lucide-react";

export default function SkyOrbViewer({ educationalData }) {
  const [activeKey, setActiveKey] = useState("milkyWay");
  const [viewMode, setViewMode] = useState("galaxy"); // 'galaxy' | 'solar'

  const celestialObjects = [
    {
      key: "milkyWay",
      name: "Milky Way Galaxy",
      tag: "Galactic Scale",
      x: 50,
      y: 42,
      scale: "100,000 Light Years",
      highlightColor: "#58E6FF"
    },
    {
      key: "solarSystem",
      name: "Our Solar System",
      tag: "Orion Arm Sub-Cluster",
      x: 64,
      y: 52,
      scale: "~26,000 LY from Core",
      highlightColor: "#39A9FF"
    },
    {
      key: "sun",
      name: "The Sun (Surya)",
      tag: "G-Type Main Sequence",
      x: 62,
      y: 50,
      scale: "1 AU / Center of System",
      highlightColor: "#FFD058"
    },
    {
      key: "earth",
      name: "Earth (Prithvi)",
      tag: "Terrestrial Life Oasis",
      x: 66,
      y: 53,
      scale: "1.00 AU from Sun",
      highlightColor: "#58E6FF"
    },
    {
      key: "mars",
      name: "Mars (Mangal)",
      tag: "Interplanetary Frontier",
      x: 70,
      y: 55,
      scale: "1.52 AU from Sun",
      highlightColor: "#FF7A58"
    },
    {
      key: "jupiter",
      name: "Jupiter (Brihaspati)",
      tag: "Gas Giant Protector",
      x: 75,
      y: 58,
      scale: "5.20 AU from Sun",
      highlightColor: "#E2AA76"
    },
    {
      key: "saturn",
      name: "Saturn (Shani)",
      tag: "Ringed Titan",
      x: 80,
      y: 62,
      scale: "9.58 AU from Sun",
      highlightColor: "#D8C395"
    }
  ];

  const currentInfo = educationalData?.[activeKey] || {
    title: "Celestial Object",
    distance: "Cosmic Coordinates",
    fact: "Select an object to inspect its scientific details."
  };

  const activeObj = celestialObjects.find((o) => o.key === activeKey);

  return (
    <div
      className="glass-panel"
      style={{
        padding: "24px",
        borderRadius: "20px",
        border: "1px solid rgba(88, 230, 255, 0.25)",
        background: "rgba(8, 13, 27, 0.8)",
        marginTop: "20px"
      }}
    >
      {/* Header Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "18px",
          borderBottom: "1px solid rgba(130, 180, 255, 0.15)",
          paddingBottom: "14px"
        }}
      >
        <div>
          <div className="eyebrow">Interactive Scientific Explorer</div>
          <h3 style={{ fontSize: "1.25rem", color: "#FFFFFF", marginTop: "4px" }}>
            SKY ORB: Celestial Volumetric Map
          </h3>
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => setViewMode("galaxy")}
            style={{
              padding: "6px 14px",
              borderRadius: "8px",
              fontSize: "0.8rem",
              fontFamily: "var(--font-heading)",
              cursor: "pointer",
              background:
                viewMode === "galaxy" ? "rgba(88, 230, 255, 0.2)" : "rgba(17, 27, 53, 0.6)",
              color: viewMode === "galaxy" ? "var(--color-cyan)" : "var(--color-muted-text)",
              border:
                viewMode === "galaxy"
                  ? "1px solid var(--color-cyan)"
                  : "1px solid rgba(130, 180, 255, 0.15)"
            }}
          >
            Galactic Macro View
          </button>
          <button
            onClick={() => {
              setViewMode("solar");
              if (activeKey === "milkyWay") setActiveKey("solarSystem");
            }}
            style={{
              padding: "6px 14px",
              borderRadius: "8px",
              fontSize: "0.8rem",
              fontFamily: "var(--font-heading)",
              cursor: "pointer",
              background:
                viewMode === "solar" ? "rgba(88, 230, 255, 0.2)" : "rgba(17, 27, 53, 0.6)",
              color: viewMode === "solar" ? "var(--color-cyan)" : "var(--color-muted-text)",
              border:
                viewMode === "solar"
                  ? "1px solid var(--color-cyan)"
                  : "1px solid rgba(130, 180, 255, 0.15)"
            }}
          >
            Solar System Focus
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
          alignItems: "center"
        }}
      >
        {/* Interactive Visual Overlay Box */}
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "1 / 1",
            borderRadius: "18px",
            overflow: "hidden",
            background: "radial-gradient(circle at center, #0B1326 0%, #03050B 100%)",
            border: "1px solid rgba(130, 180, 255, 0.2)",
            boxShadow: "inset 0 0 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(57, 169, 255, 0.1)"
          }}
        >
          {/* Base Orb Product Render */}
          <img
            src="/assets/sky-orb.jpg"
            alt="SKY ORB internal celestial structure"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: viewMode === "solar" ? "scale(1.3) brightness(1.15)" : "none",
              transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease"
            }}
          />

          {/* Holographic Radar Grids Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background:
                "radial-gradient(circle at center, transparent 40%, rgba(3, 5, 11, 0.4) 90%)"
            }}
          />

          {/* Interactive Celestial Hotspots */}
          <svg
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none"
            }}
            viewBox="0 0 100 100"
          >
            {/* Guide circle around solar system */}
            <circle
              cx="70"
              cy="54"
              r="14"
              fill="none"
              stroke="rgba(88, 230, 255, 0.25)"
              strokeWidth="0.5"
              strokeDasharray="1.5 1.5"
            />
            {/* Pointer line to active item */}
            {activeObj && (
              <line
                x1={activeObj.x}
                y1={activeObj.y}
                x2={activeObj.x > 50 ? activeObj.x + 8 : activeObj.x - 8}
                y2={activeObj.y - 8}
                stroke={activeObj.highlightColor}
                strokeWidth="0.8"
                strokeDasharray="1 1"
              />
            )}
          </svg>

          {/* Clickable Pins */}
          {celestialObjects.map((obj) => {
            const isSelected = activeKey === obj.key;
            return (
              <button
                key={obj.key}
                onClick={() => setActiveKey(obj.key)}
                title={`Click to inspect ${obj.name}`}
                style={{
                  position: "absolute",
                  left: `${obj.x}%`,
                  top: `${obj.y}%`,
                  transform: "translate(-50%, -50%)",
                  width: isSelected ? "24px" : "16px",
                  height: isSelected ? "24px" : "16px",
                  borderRadius: "50%",
                  background: isSelected
                    ? obj.highlightColor
                    : "rgba(15, 24, 45, 0.8)",
                  border: `2px solid ${obj.highlightColor}`,
                  boxShadow: isSelected
                    ? `0 0 20px ${obj.highlightColor}, 0 0 35px ${obj.highlightColor}`
                    : "0 0 10px rgba(0,0,0,0.8)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: isSelected ? 20 : 10,
                  transition: "all 0.25s ease"
                }}
              >
                {isSelected && (
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#FFFFFF"
                    }}
                  />
                )}
              </button>
            );
          })}

          {/* Floating Scale Badge */}
          <div
            style={{
              position: "absolute",
              bottom: "14px",
              left: "14px",
              padding: "6px 12px",
              borderRadius: "8px",
              background: "rgba(3, 5, 11, 0.85)",
              border: "1px solid rgba(130, 180, 255, 0.2)",
              backdropFilter: "blur(10px)",
              fontSize: "0.72rem",
              fontFamily: "var(--font-heading)",
              color: "var(--color-cyan)",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <Compass size={12} />
            <span>Interactive Celestial Hotspots Active</span>
          </div>
        </div>

        {/* Detailed Educational Display Side */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Target Selector Pills */}
          <div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "var(--color-muted-text)",
                fontFamily: "var(--font-heading)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "8px"
              }}
            >
              Select Celestial Marker:
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {celestialObjects.map((obj) => (
                <button
                  key={obj.key}
                  onClick={() => setActiveKey(obj.key)}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "8px",
                    fontSize: "0.78rem",
                    fontFamily: "var(--font-heading)",
                    cursor: "pointer",
                    background:
                      activeKey === obj.key
                        ? "rgba(88, 230, 255, 0.22)"
                        : "rgba(17, 27, 53, 0.4)",
                    color:
                      activeKey === obj.key ? "#FFFFFF" : "var(--color-muted-text)",
                    border:
                      activeKey === obj.key
                        ? `1px solid ${obj.highlightColor}`
                        : "1px solid rgba(130, 180, 255, 0.12)",
                    transition: "all 0.2s ease"
                  }}
                >
                  {obj.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Target Card */}
          <div
            style={{
              padding: "20px",
              borderRadius: "16px",
              background: "rgba(11, 19, 38, 0.75)",
              border: `1px solid ${activeObj?.highlightColor || "rgba(88, 230, 255, 0.3)"}`,
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "6px"
              }}
            >
              <span
                style={{
                  fontSize: "0.74rem",
                  fontFamily: "var(--font-heading)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: activeObj?.highlightColor || "var(--color-cyan)"
                }}
              >
                {activeObj?.tag}
              </span>
              <span
                style={{
                  fontSize: "0.72rem",
                  color: "var(--color-muted-text)",
                  fontFamily: "var(--font-heading)"
                }}
              >
                {currentInfo.distance}
              </span>
            </div>

            <h4 style={{ fontSize: "1.3rem", color: "#FFFFFF", marginBottom: "10px" }}>
              {currentInfo.title}
            </h4>

            <p
              style={{
                color: "#D0DCF2",
                fontSize: "0.92rem",
                lineHeight: "1.7",
                marginBottom: "14px"
              }}
            >
              {currentInfo.fact}
            </p>

            {/* Scientific Accuracy Disclaimer note */}
            <div
              style={{
                padding: "10px 14px",
                borderRadius: "10px",
                background: "rgba(8, 13, 27, 0.6)",
                border: "1px solid rgba(130, 180, 255, 0.12)",
                fontSize: "0.78rem",
                color: "var(--color-muted-text)",
                display: "flex",
                gap: "8px",
                alignItems: "flex-start"
              }}
            >
              <Info size={16} color="#58E6FF" style={{ flexShrink: 0, marginTop: "2px" }} />
              <span>
                <strong>Astrophysical Context:</strong> The Milky Way spans 100,000 light-years and billions of stars.
                Our entire Solar System occupies a single localized micro-region within the Orion spiral arm.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
