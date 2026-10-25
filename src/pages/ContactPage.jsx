import React from "react";
import { Mail, MapPin, Compass, Sparkles, MessageSquare, Code2, Users } from "lucide-react";
import ContactForm from "../components/ContactForm";
import DeveloperCard from "../components/DeveloperCard";
import { developers } from "../data/developers";

export default function ContactPage() {
  return (
    <div style={{ paddingTop: "120px", paddingBottom: "100px", minHeight: "100vh" }}>
      <div className="container-custom">
        {/* Page Header */}
        <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 50px" }}>
          <div className="eyebrow" style={{ justifyContent: "center", marginBottom: "12px" }}>
            TRANSMISSIONS & COLLABORATIONS
          </div>
          <h1
            style={{
              fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)",
              fontWeight: "800",
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
              lineHeight: "1.15",
              marginBottom: "16px"
            }}
          >
            LET’S CONNECT <br />
            <span
              style={{
                background: "linear-gradient(135deg, #58E6FF 0%, #39A9FF 50%, #8857FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              BEYOND THE STARS.
            </span>
          </h1>
          <p
            style={{
              fontSize: "1.08rem",
              color: "var(--color-muted-text)",
              lineHeight: "1.7"
            }}
          >
            Have an idea, a question, or a vision for the next frontier? Reach out to the team behind
            ORBITAL.
          </p>
        </div>

        {/* Contact Form & Information Split Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "36px",
            alignItems: "start",
            marginBottom: "90px"
          }}
        >
          {/* Left Column: Contact Form */}
          <ContactForm />

          {/* Right Column: Communications Hub Context */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {/* Quick Context Card */}
            <div
              className="glass-panel"
              style={{
                padding: "32px 28px",
                borderRadius: "22px",
                border: "1px solid rgba(130, 180, 255, 0.2)",
                background: "rgba(11, 19, 38, 0.7)"
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "rgba(88, 230, 255, 0.12)",
                  border: "1px solid rgba(88, 230, 255, 0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px"
                }}
              >
                <MessageSquare size={24} color="var(--color-cyan)" />
              </div>
              <h3 style={{ fontSize: "1.3rem", color: "#FFFFFF", marginBottom: "10px" }}>
                Undergraduate Project Showcase
              </h3>
              <p
                style={{
                  color: "var(--color-muted-text)",
                  fontSize: "0.92rem",
                  lineHeight: "1.65",
                  marginBottom: "20px"
                }}
              >
                This web platform serves as an interactive college group project demonstration. We welcome
                evaluations, design critiques, technical feedback, and discussions on space exploration.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  borderTop: "1px solid rgba(130, 180, 255, 0.12)",
                  paddingTop: "18px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <Mail size={18} color="var(--color-cyan)" />
                  <span style={{ fontSize: "0.88rem", color: "#EAF3FF" }}>
                    orbital.concept.team@gmail.com
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <MapPin size={18} color="#39A9FF" />
                  <span style={{ fontSize: "0.88rem", color: "#EAF3FF" }}>
                    Department of Computer Science & Engineering, India
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <Sparkles size={18} color="#8857FF" />
                  <span style={{ fontSize: "0.88rem", color: "#EAF3FF" }}>
                    Frontend Architecture: React + Vite + Framer Motion
                  </span>
                </div>
              </div>
            </div>

            {/* Academic Evaluation Guidelines */}
            <div
              className="glass-panel"
              style={{
                padding: "24px 28px",
                borderRadius: "18px",
                border: "1px solid rgba(130, 180, 255, 0.16)",
                background: "rgba(8, 13, 27, 0.6)"
              }}
            >
              <h4 style={{ fontSize: "0.95rem", color: "#FFFFFF", marginBottom: "8px" }}>
                Evaluation Checklist Verified
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontSize: "0.84rem",
                  color: "var(--color-muted-text)"
                }}
              >
                <li>✓ Responsive cross-device compatibility</li>
                <li>✓ 14 unique concept space products</li>
                <li>✓ Full client-side input validation on forms</li>
                <li>✓ Interactive SKY ORB celestial explorer</li>
                <li>✓ COSMOS Encyclopedia multi-spread preview</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section: MEET THE DEVELOPERS */}
        <section style={{ position: "relative" }}>
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 44px" }}>
            <div className="eyebrow" style={{ justifyContent: "center", marginBottom: "10px" }}>
              COLLEGE GROUP PROJECT TEAM
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                fontWeight: "800",
                color: "#FFFFFF",
                letterSpacing: "-0.01em"
              }}
            >
              THE MINDS BEHIND ORBITAL.
            </h2>
            <p
              style={{
                color: "var(--color-muted-text)",
                fontSize: "1rem",
                marginTop: "10px",
                lineHeight: "1.6"
              }}
            >
              Engineered, designed, and presented by our three-member student engineering team.
            </p>
          </div>

          {/* Three Balanced Glassmorphic Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "28px",
              alignItems: "stretch"
            }}
          >
            {developers.map((dev) => (
              <DeveloperCard key={dev.id} developer={dev} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
