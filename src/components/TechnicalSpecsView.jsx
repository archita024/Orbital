import React from "react";
import { Cpu, ShieldCheck, Activity, Gauge, Terminal, AlertCircle } from "lucide-react";

export default function TechnicalSpecsView({ product }) {
  const isChandra = product.id === "chandra-rover";
  const isGagan = product.id === "gagan-x";
  const isFlask = product.id === "jal-x-flask";

  return (
    <div
      className="glass-panel"
      style={{
        padding: "24px",
        borderRadius: "20px",
        border: "1px solid rgba(57, 169, 255, 0.25)",
        background: "rgba(6, 11, 23, 0.85)",
        marginTop: "20px"
      }}
    >
      {/* Title & Telemetry Status Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          marginBottom: "18px",
          borderBottom: "1px solid rgba(130, 180, 255, 0.15)",
          paddingBottom: "12px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "var(--color-cyan)",
              boxShadow: "0 0 10px var(--color-cyan)"
            }}
          />
          <h4
            style={{
              fontSize: "1.1rem",
              color: "#FFFFFF",
              letterSpacing: "0.04em",
              textTransform: "uppercase"
            }}
          >
            {isFlask ? "Material Science & Ergonomic Architecture" : "Mission Telemetry & Engineering Schematics"}
          </h4>
        </div>

        <div
          style={{
            fontSize: "0.74rem",
            fontFamily: "monospace",
            color: "var(--color-cyan)",
            padding: "4px 10px",
            background: "rgba(88, 230, 255, 0.1)",
            border: "1px solid rgba(88, 230, 255, 0.2)",
            borderRadius: "6px"
          }}
        >
          CONCEPT SYSTEM PROTOCOL // V-3.8
        </div>
      </div>

      {/* Dynamic Telemetry / Material Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "14px",
          marginBottom: "20px"
        }}
      >
        {isChandra && (
          <>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Mobility Matrix</div>
              <div style={valStyle}>6-Wheel Rocker-Bogie</div>
              <div style={subValStyle}>Zero-slip articulated titanium mesh tires</div>
            </div>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Scientific Arm</div>
              <div style={valStyle}>5-DOF LIBS Laser</div>
              <div style={subValStyle}>Laser-induced plasma breakdown spectrometer</div>
            </div>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Lunar Night Survival</div>
              <div style={valStyle}>Phase-Change Wax</div>
              <div style={subValStyle}>Withstands -180°C South Pole cryogenic dark</div>
            </div>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Autonomous Range</div>
              <div style={valStyle}>500 m / Lunar Sol</div>
              <div style={subValStyle}>Stereoscopic dual Hazcam visual odometry</div>
            </div>
          </>
        )}

        {isGagan && (
          <>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Propulsion Architecture</div>
              <div style={valStyle}>Quad Xenon Ion Matrix</div>
              <div style={subValStyle}>Continuous low-thrust high-Isp interplanetary transit</div>
            </div>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Crew Life Support</div>
              <div style={valStyle}>6-Astronaut Habitats</div>
              <div style={subValStyle}>Sabatier CO2 loop + water reclamation closed system</div>
            </div>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Delta-V Velocity Budget</div>
              <div style={valStyle}>18,400 m/s</div>
              <div style={subValStyle}>Deep-space gravity assist planetary injection</div>
            </div>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Hull Protection</div>
              <div style={valStyle}>Basalt-Graphene Tiles</div>
              <div style={subValStyle}>Extreme thermal re-entry & radiation tolerance</div>
            </div>
          </>
        )}

        {isFlask && (
          <>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Core Metallurgical Alloy</div>
              <div style={valStyle}>Grade-5 Titanium (Ti-6Al-4V)</div>
              <div style={subValStyle}>Machined from a single solid aerospace billet</div>
            </div>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Thermal Insulation</div>
              <div style={valStyle}>3mm Silica Aerogel Blanket</div>
              <div style={subValStyle}>48-hour cold preservation in vacuum extremes</div>
            </div>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Fluid Dispenser</div>
              <div style={valStyle}>Zero-G Magnetic Valve</div>
              <div style={subValStyle}>Positive pressure seal preventing droplet dispersal</div>
            </div>
            <div style={telemetryCardStyle}>
              <div style={labelStyle}>Utility Tethering</div>
              <div style={valStyle}>2.5 kN Carabiner Loop</div>
              <div style={subValStyle}>Anchors securely to suit harness or airlock racks</div>
            </div>
          </>
        )}
      </div>

      {/* Engineering / Academic Distinction Note */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "10px",
          padding: "12px 16px",
          borderRadius: "12px",
          background: "rgba(17, 27, 53, 0.4)",
          border: "1px solid rgba(130, 180, 255, 0.15)",
          fontSize: "0.78rem",
          color: "var(--color-muted-text)"
        }}
      >
        <AlertCircle size={16} color="#39A9FF" style={{ flexShrink: 0, marginTop: "2px" }} />
        <span>
          <strong style={{ color: "var(--color-soft-white)" }}>Conceptual Distinction:</strong>{" "}
          Telemetry and structural specifications displayed above represent prospective engineering designs
          for demonstration. All components reflect speculative future space mission technologies.
        </span>
      </div>
    </div>
  );
}

const telemetryCardStyle = {
  padding: "14px",
  borderRadius: "12px",
  background: "rgba(11, 18, 36, 0.7)",
  border: "1px solid rgba(130, 180, 255, 0.12)"
};

const labelStyle = {
  fontSize: "0.72rem",
  textTransform: "uppercase",
  letterSpacing: "0.1em",
  color: "var(--color-cyan)",
  fontFamily: "var(--font-heading)",
  marginBottom: "4px"
};

const valStyle = {
  fontSize: "1.05rem",
  fontWeight: "700",
  color: "#FFFFFF",
  marginBottom: "4px"
};

const subValStyle = {
  fontSize: "0.76rem",
  color: "#A7B4CC",
  lineHeight: "1.4"
};
