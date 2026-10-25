import React from "react";
import { ExternalLink, Code2, Sparkles, UserCheck } from "lucide-react";

export default function DeveloperCard({ developer }) {
  const isExternalUrl =
    developer.portfolioUrl &&
    (developer.portfolioUrl.startsWith("http://") ||
      developer.portfolioUrl.startsWith("https://"));

  return (
    <div
      className="glass-card"
      style={{
        padding: "28px 24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        border: "1px solid rgba(130, 180, 255, 0.2)",
        borderRadius: "22px",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Ambient Gradient Header Accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: `linear-gradient(90deg, ${developer.accentColor}, transparent)`
        }}
      />

      <div>
        {/* Avatar and Initials Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "18px" }}>
          <div
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "50%",
              overflow: "hidden",
              border: `2px solid ${developer.accentColor}`,
              boxShadow: `0 0 20px ${developer.accentColor}33`,
              background: "#080D1B",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.3rem",
              fontWeight: "700",
              color: "#FFFFFF",
              fontFamily: "var(--font-heading)"
            }}
          >
            {developer.avatar ? (
              <img
                src={developer.avatar}
                alt={developer.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              developer.initials
            )}
          </div>

          <div>
            <h3
              style={{
                fontSize: "1.25rem",
                color: "#FFFFFF",
                fontWeight: "700",
                lineHeight: "1.2",
                marginBottom: "4px"
              }}
            >
              {developer.name}
            </h3>
            <div
              style={{
                fontSize: "0.82rem",
                color: developer.accentColor,
                fontFamily: "var(--font-heading)",
                fontWeight: "600",
                letterSpacing: "0.04em"
              }}
            >
              {developer.role}
            </div>
          </div>
        </div>

        {/* Short Bio */}
        <p
          style={{
            color: "var(--color-muted-text)",
            fontSize: "0.88rem",
            lineHeight: "1.6",
            marginBottom: "18px"
          }}
        >
          {developer.bio}
        </p>

        {/* Project Contribution highlight */}
        <div
          style={{
            padding: "12px 14px",
            borderRadius: "12px",
            background: "rgba(11, 19, 38, 0.65)",
            border: "1px solid rgba(130, 180, 255, 0.12)",
            marginBottom: "18px"
          }}
        >
          <div
            style={{
              fontSize: "0.72rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "var(--color-cyan)",
              fontFamily: "var(--font-heading)",
              marginBottom: "4px",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <Sparkles size={12} />
            <span>Key Project Contribution</span>
          </div>
          <div style={{ fontSize: "0.82rem", color: "#EAF3FF", lineHeight: "1.45" }}>
            {developer.contribution}
          </div>
        </div>

        {/* Skill tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "22px" }}>
          {developer.skills.map((skill, idx) => (
            <span
              key={idx}
              style={{
                padding: "3px 9px",
                borderRadius: "6px",
                background: "rgba(17, 27, 53, 0.7)",
                border: "1px solid rgba(130, 180, 255, 0.15)",
                fontSize: "0.72rem",
                color: "var(--color-muted-text)"
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Visit Portfolio Button (Clickable, editable, opens external URL in new tab safely) */}
      <a
        href={developer.portfolioUrl}
        target={isExternalUrl ? "_blank" : undefined}
        rel={isExternalUrl ? "noopener noreferrer" : undefined}
        className="btn-secondary"
        style={{
          width: "100%",
          padding: "11px",
          justifyContent: "center",
          fontSize: "0.88rem",
          borderRadius: "10px",
          gap: "8px",
          textAlign: "center"
        }}
        onClick={(e) => {
          if (!isExternalUrl) {
            e.preventDefault();
            alert(
              `Portfolio link for ${developer.name} is currently configured to: ${developer.portfolioUrl}\n\nTo update with your live portfolio URL, edit 'src/data/developers.js'.`
            );
          }
        }}
      >
        <span>Visit Portfolio</span>
        <ExternalLink size={14} />
      </a>
    </div>
  );
}
