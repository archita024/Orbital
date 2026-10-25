import React, { useEffect, useRef } from "react";

export default function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener("resize", handleResize);

    // Star data structures
    const STAR_COUNT = Math.min(180, Math.floor((width * height) / 8000));
    let stars = [];

    const initStars = () => {
      stars = [];
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.4 + 0.3,
          baseAlpha: Math.random() * 0.6 + 0.2,
          alpha: Math.random() * 0.6 + 0.2,
          speed: Math.random() * 0.08 + 0.02,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinkleOffset: Math.random() * Math.PI * 2,
          color:
            Math.random() > 0.8
              ? "#58E6FF"
              : Math.random() > 0.6
              ? "#A7B4CC"
              : Math.random() > 0.4
              ? "#8857FF"
              : "#FFFFFF"
        });
      }
    };

    initStars();

    let time = 0;
    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Gentle drift downwards
        star.y += star.speed;
        if (star.y > height) {
          star.y = 0;
          star.x = Math.random() * width;
        }

        // Twinkle calculation
        const currentAlpha =
          star.baseAlpha + Math.sin(time * star.twinkleSpeed * 100 + star.twinkleOffset) * 0.25;
        const clampedAlpha = Math.max(0.1, Math.min(0.9, currentAlpha));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = clampedAlpha;
        ctx.shadowBlur = star.radius > 1.2 ? 6 : 0;
        ctx.shadowColor = star.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1.0;
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
        overflow: "hidden"
      }}
      aria-hidden="true"
    >
      {/* Base Deep Cosmic Space Gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(17, 27, 53, 0.45), transparent 70%), radial-gradient(ellipse 60% 40% at 85% 60%, rgba(136, 87, 255, 0.08), transparent 70%), radial-gradient(ellipse 50% 50% at 15% 40%, rgba(57, 169, 255, 0.08), transparent 70%), #03050B"
        }}
      />

      {/* Subtle planetary silhouette in distant background */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          right: "4%",
          width: "480px",
          height: "480px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 35%, rgba(17, 27, 53, 0.6) 0%, rgba(8, 13, 27, 0.95) 75%, transparent 100%)",
          border: "1px solid rgba(88, 230, 255, 0.06)",
          boxShadow:
            "inset -20px -20px 60px rgba(3, 5, 11, 0.9), 0 0 50px rgba(57, 169, 255, 0.04)",
          opacity: 0.4,
          filter: "blur(0.5px)"
        }}
      />

      {/* Dynamic Starfield Canvas */}
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
}
