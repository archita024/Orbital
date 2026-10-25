import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Sparkles, RefreshCw } from "lucide-react";
import confetti from "canvas-confetti";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address (e.g. name@domain.com)";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please write your message";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Realistic asynchronous dispatch simulation
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Trigger celebratory cosmic confetti
      try {
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#58E6FF", "#39A9FF", "#8857FF", "#FFFFFF"]
        });
      } catch (err) {
        // graceful fallback if canvas-confetti is not loaded
      }
    }, 700);
  };

  const handleReset = () => {
    setFormData({ fullName: "", email: "", subject: "", message: "" });
    setSubmitted(false);
    setErrors({});
  };

  if (submitted) {
    return (
      <div
        className="glass-panel"
        style={{
          padding: "44px 32px",
          textAlign: "center",
          borderRadius: "22px",
          border: "1px solid rgba(88, 230, 255, 0.35)",
          background: "rgba(11, 19, 38, 0.8)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.4), 0 0 30px rgba(88, 230, 255, 0.15)"
        }}
      >
        <div
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            background: "rgba(88, 230, 255, 0.15)",
            border: "2px solid var(--color-cyan)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px"
          }}
        >
          <CheckCircle2 size={32} color="var(--color-cyan)" />
        </div>

        <div className="eyebrow" style={{ marginBottom: "8px" }}>
          TRANSMISSION RECEIVED
        </div>
        <h3 style={{ fontSize: "1.6rem", color: "#FFFFFF", marginBottom: "12px" }}>
          Thank You, {formData.fullName}!
        </h3>
        <p
          style={{
            color: "var(--color-muted-text)",
            fontSize: "0.95rem",
            lineHeight: "1.65",
            maxWidth: "480px",
            margin: "0 auto 24px"
          }}
        >
          Your inquiry regarding <strong style={{ color: "#EAF3FF" }}>"{formData.subject}"</strong> has
          been processed in our simulated communications hub.
        </p>

        <div
          style={{
            padding: "12px 18px",
            borderRadius: "12px",
            background: "rgba(17, 27, 53, 0.5)",
            border: "1px solid rgba(130, 180, 255, 0.15)",
            fontSize: "0.8rem",
            color: "var(--color-muted-text)",
            maxWidth: "460px",
            margin: "0 auto 28px"
          }}
        >
          <strong>Academic Note:</strong> This is a frontend demonstration for the ORBITAL college project.
          No actual emails or telemetry packets are stored permanently on an external server.
        </div>

        <button
          onClick={handleReset}
          className="btn-secondary"
          style={{ margin: "0 auto", gap: "8px" }}
        >
          <RefreshCw size={16} />
          <span>Send Another Transmission</span>
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-panel"
      style={{
        padding: "36px 30px",
        borderRadius: "22px",
        border: "1px solid rgba(130, 180, 255, 0.22)",
        background: "rgba(8, 13, 27, 0.8)",
        boxShadow: "0 16px 45px rgba(0, 0, 0, 0.35)"
      }}
    >
      <div style={{ marginBottom: "24px" }}>
        <div className="eyebrow" style={{ marginBottom: "6px" }}>
          COMMUNICATIONS CHANNEL
        </div>
        <h3 style={{ fontSize: "1.45rem", color: "#FFFFFF", marginBottom: "6px" }}>
          Transmit a Message
        </h3>
        <p style={{ fontSize: "0.88rem", color: "var(--color-muted-text)" }}>
          Reach out to the developers with feedback, questions, or conceptual inquiries.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {/* Row 1: Full Name & Email */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px"
          }}
        >
          {/* Full Name */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              htmlFor="fullName"
              style={{
                fontSize: "0.82rem",
                fontFamily: "var(--font-heading)",
                letterSpacing: "0.04em",
                color: "#EAF3FF"
              }}
            >
              Full Name <span style={{ color: "var(--color-cyan)" }}>*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="e.g. Vikram Sarabhai"
              value={formData.fullName}
              onChange={handleChange}
              className="glass-input"
              style={{
                borderColor: errors.fullName ? "#FF5858" : undefined
              }}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
            />
            {errors.fullName && (
              <span
                id="fullName-error"
                style={{
                  fontSize: "0.75rem",
                  color: "#FF7A7A",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                <AlertCircle size={12} /> {errors.fullName}
              </span>
            )}
          </div>

          {/* Email Address */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              htmlFor="email"
              style={{
                fontSize: "0.82rem",
                fontFamily: "var(--font-heading)",
                letterSpacing: "0.04em",
                color: "#EAF3FF"
              }}
            >
              Email Address <span style={{ color: "var(--color-cyan)" }}>*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="explorer@orbital-lab.org"
              value={formData.email}
              onChange={handleChange}
              className="glass-input"
              style={{
                borderColor: errors.email ? "#FF5858" : undefined
              }}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span
                id="email-error"
                style={{
                  fontSize: "0.75rem",
                  color: "#FF7A7A",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                <AlertCircle size={12} /> {errors.email}
              </span>
            )}
          </div>
        </div>

        {/* Subject */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label
            htmlFor="subject"
            style={{
              fontSize: "0.82rem",
              fontFamily: "var(--font-heading)",
              letterSpacing: "0.04em",
              color: "#EAF3FF"
            }}
          >
            Subject <span style={{ color: "var(--color-cyan)" }}>*</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="e.g. SKY ORB celestial scale calibration inquiry"
            value={formData.subject}
            onChange={handleChange}
            className="glass-input"
            style={{
              borderColor: errors.subject ? "#FF5858" : undefined
            }}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "subject-error" : undefined}
          />
          {errors.subject && (
            <span
              id="subject-error"
              style={{
                fontSize: "0.75rem",
                color: "#FF7A7A",
                display: "flex",
                alignItems: "center",
                gap: "4px"
              }}
            >
              <AlertCircle size={12} /> {errors.subject}
            </span>
          )}
        </div>

        {/* Message */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label
            htmlFor="message"
            style={{
              fontSize: "0.82rem",
              fontFamily: "var(--font-heading)",
              letterSpacing: "0.04em",
              color: "#EAF3FF"
            }}
          >
            Message <span style={{ color: "var(--color-cyan)" }}>*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Write your message, feedback, or collaborative ideas..."
            value={formData.message}
            onChange={handleChange}
            className="glass-input"
            style={{
              resize: "vertical",
              borderColor: errors.message ? "#FF5858" : undefined
            }}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <span
              id="message-error"
              style={{
                fontSize: "0.75rem",
                color: "#FF7A7A",
                display: "flex",
                alignItems: "center",
                gap: "4px"
              }}
            >
              <AlertCircle size={12} /> {errors.message}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary"
          style={{
            marginTop: "8px",
            width: "100%",
            padding: "14px",
            fontSize: "0.95rem"
          }}
        >
          {isSubmitting ? (
            <span>Transmitting Signal...</span>
          ) : (
            <>
              <span>Send Message</span>
              <Send size={16} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
