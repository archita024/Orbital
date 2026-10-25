import React from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  Sparkles,
  Telescope,
  Rocket,
  Globe2,
  Atom,
  Flame,
  BookOpen,
  ArrowRight,
  ShieldAlert
} from "lucide-react";

export default function MissionPage() {
  return (
    <div style={{ paddingTop: "120px", paddingBottom: "100px", minHeight: "100vh" }}>
      <div className="container-custom">
        {/* Hero Banner */}
        <div style={{ textAlign: "center", maxWidth: "840px", margin: "0 auto 60px" }}>
          <div className="eyebrow" style={{ justifyContent: "center", marginBottom: "12px" }}>
            THE ORBITAL PHILOSOPHY
          </div>
          <h1
            style={{
              fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
              fontWeight: "800",
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
              lineHeight: "1.15",
              marginBottom: "20px"
            }}
          >
            OUR JOURNEY BEGINS <br />
            <span
              style={{
                background: "linear-gradient(135deg, #58E6FF 0%, #39A9FF 50%, #8857FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              BEYOND THE BLUE.
            </span>
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--color-muted-text)",
              lineHeight: "1.8",
              maxWidth: "720px",
              margin: "0 auto"
            }}
          >
            ORBITAL is a fictional space-inspired brand created to make space science, discovery,
            and exploration more engaging through imaginative, museum-quality products. We bridge
            humanity’s deepest curiosity with the poetry of the cosmos.
          </p>
        </div>

        {/* Narrative Section: Our Story, Mission, and Vision */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "28px",
            marginBottom: "60px"
          }}
        >
          {/* Card 1: Our Story */}
          <div
            className="glass-panel"
            style={{
              padding: "36px 30px",
              borderRadius: "22px",
              border: "1px solid rgba(88, 230, 255, 0.22)"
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
                marginBottom: "18px"
              }}
            >
              <Rocket size={24} color="var(--color-cyan)" />
            </div>
            <h3 style={{ fontSize: "1.4rem", color: "#FFFFFF", marginBottom: "12px" }}>
              Our Story
            </h3>
            <p style={{ color: "var(--color-muted-text)", fontSize: "0.95rem", lineHeight: "1.7" }}>
              Founded conceptually as an undergraduate college initiative, ORBITAL was born out of
              profound admiration for the milestones of Indian space exploration. From transporting
              sounding rocket cones on bicycles in Thumba to probing lunar south poles and observing
              the Sun from Lagrange Point 1, India’s cosmic story proves that imagination and ingenuity
              know no bounds.
            </p>
          </div>

          {/* Card 2: Our Mission */}
          <div
            className="glass-panel"
            style={{
              padding: "36px 30px",
              borderRadius: "22px",
              border: "1px solid rgba(57, 169, 255, 0.22)"
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "rgba(57, 169, 255, 0.12)",
                border: "1px solid rgba(57, 169, 255, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "18px"
              }}
            >
              <Compass size={24} color="#39A9FF" />
            </div>
            <h3 style={{ fontSize: "1.4rem", color: "#FFFFFF", marginBottom: "12px" }}>
              Our Mission
            </h3>
            <p style={{ color: "var(--color-muted-text)", fontSize: "0.95rem", lineHeight: "1.7" }}>
              To demystify the cosmos through luxury tangible artifacts. Whether through optical-grade
              volumetric galaxy spheres like the SKY ORB, illustrated astronomical treatises like the COSMOS
              Encyclopedia, or speculative spacecraft concepts, our mission is to ignite scientific curiosity
              in the next generation of engineers, astrophysicists, and dreamers.
            </p>
          </div>

          {/* Card 3: Our Vision */}
          <div
            className="glass-panel"
            style={{
              padding: "36px 30px",
              borderRadius: "22px",
              border: "1px solid rgba(136, 87, 255, 0.22)"
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "rgba(136, 87, 255, 0.12)",
                border: "1px solid rgba(136, 87, 255, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "18px"
              }}
            >
              <Globe2 size={24} color="#8857FF" />
            </div>
            <h3 style={{ fontSize: "1.4rem", color: "#FFFFFF", marginBottom: "12px" }}>
              Our Vision
            </h3>
            <p style={{ color: "var(--color-muted-text)", fontSize: "0.95rem", lineHeight: "1.7" }}>
              A world where every classroom, workspace, and living space features a window into the stars.
              We envision an interconnected culture of exploratory thinking where humanity views Earth not as
              an isolated domain, but as a precious cradle embarking into the boundless universe.
            </p>
          </div>
        </div>

        {/* 3 Pillars: Innovation, Discovery, Knowledge */}
        <div
          className="glass-panel"
          style={{
            padding: "48px 36px",
            borderRadius: "24px",
            border: "1px solid rgba(130, 180, 255, 0.2)",
            background: "rgba(8, 13, 27, 0.8)",
            marginBottom: "60px"
          }}
        >
          <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 40px" }}>
            <div className="eyebrow" style={{ justifyContent: "center", marginBottom: "8px" }}>
              FOUNDATIONAL PILLARS
            </div>
            <h2 style={{ fontSize: "2rem", color: "#FFFFFF" }}>Built on Three Unshakable Principles</h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "28px"
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                <Flame size={20} color="var(--color-cyan)" />
                <h4 style={{ fontSize: "1.2rem", color: "#FFFFFF" }}>1. Innovation</h4>
              </div>
              <p style={{ color: "var(--color-muted-text)", fontSize: "0.9rem", lineHeight: "1.65" }}>
                We engineer speculative designs adhering to genuine principles of physics, orbital
                mechanics, and material sciences. Every curve, thruster cluster, and thermal blanket has a
                conceptual rationale.
              </p>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                <Telescope size={20} color="#39A9FF" />
                <h4 style={{ fontSize: "1.2rem", color: "#FFFFFF" }}>2. Discovery</h4>
              </div>
              <p style={{ color: "var(--color-muted-text)", fontSize: "0.9rem", lineHeight: "1.65" }}>
                Science advances when bold questions are asked. Our products honor historic milestones and
                dare users to envision future off-world settlements, rovers navigating lunar polar craters,
                and interstellar voyages.
              </p>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                <BookOpen size={20} color="#8857FF" />
                <h4 style={{ fontSize: "1.2rem", color: "#FFFFFF" }}>3. Knowledge</h4>
              </div>
              <p style={{ color: "var(--color-muted-text)", fontSize: "0.9rem", lineHeight: "1.65" }}>
                Education is at the heart of ORBITAL. Products are accompanied by scientific context,
                astronomical scale guides, and historical tributes that transform decorative pieces into
                lifelong learning tools.
              </p>
            </div>
          </div>
        </div>

        {/* Responsible Academic Notice */}
        <div
          className="glass-panel"
          style={{
            padding: "24px 30px",
            borderRadius: "18px",
            border: "1px solid rgba(130, 180, 255, 0.16)",
            background: "rgba(11, 19, 38, 0.5)",
            display: "flex",
            alignItems: "flex-start",
            gap: "16px"
          }}
        >
          <ShieldAlert size={24} color="var(--color-cyan)" style={{ flexShrink: 0, marginTop: "2px" }} />
          <div>
            <h4 style={{ fontSize: "0.95rem", color: "#FFFFFF", marginBottom: "4px" }}>
              Project Independence & Academic Integrity
            </h4>
            <p style={{ fontSize: "0.85rem", color: "var(--color-muted-text)", lineHeight: "1.6" }}>
              ORBITAL is an independent creative college project. ISRO, NASA, and historic missions are
              referenced solely as sources of scientific inspiration. This website is not endorsed by,
              affiliated with, or operated by any government space agency or commercial aerospace contractor.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
