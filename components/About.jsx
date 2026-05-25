"use client";

import { useEffect, useRef } from "react";

const highlights = [
  {
    icon: "📱",
    title: "Cross-Platform Apps",
    desc: "Published apps on both Android & iOS with Flutter",
  },
  {
    icon: "⚙️",
    title: "Backend Systems",
    desc: "Real-time, scalable infrastructure with Node.js & databases",
  },
  {
    icon: "🤖",
    title: "Automation",
    desc: "Custom scripts with Puppeteer and Python",
  },
  {
    icon: "🔌",
    title: "Hardware Integrations",
    desc: "Raspberry Pi, Barcode systems & IoT",
  },
];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) => {
              el.classList.add("visible");
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Text */}
          <div>
            <div className="reveal section-label mb-4">01 / about</div>
            <div className="reveal section-divider" style={{ transitionDelay: "0.05s" }} />
            <h2
              className="reveal font-display text-4xl md:text-5xl mb-6 leading-tight"
              style={{ color: "var(--text)", transitionDelay: "0.1s" }}
            >
              Building things{" "}
              <em className="not-italic text-gradient">that matter</em>
            </h2>

            <p
              className="reveal text-base leading-relaxed mb-5"
              style={{ color: "var(--text-dim)", transitionDelay: "0.2s" }}
            >
              I'm Ali Asar Khowaja — a Full Stack App Developer and Backend
              Engineer based in Karachi, Pakistan 🇵🇰 with <strong style={{ color: "var(--text)" }}>3+ years of experience</strong> building
              production-grade mobile apps and backend systems.
            </p>

            <p
              className="reveal text-base leading-relaxed mb-5"
              style={{ color: "var(--text-dim)", transitionDelay: "0.3s" }}
            >
              My core expertise is in Flutter for beautiful cross-platform
              experiences, paired with Node.js and Firebase for powerful
              backend logic. I care deeply about clean architecture, developer
              experience, and shipping products users actually love.
            </p>

            <p
              className="reveal text-base leading-relaxed mb-8"
              style={{ color: "var(--text-dim)", transitionDelay: "0.35s" }}
            >
              When I'm not coding, you'll find me playing guitar or piano 🎸🎹
            </p>

            <div
              className="reveal flex gap-8"
              style={{ transitionDelay: "0.4s" }}
            >
              {[
                { number: "3+", label: "Years Experience" },
                { number: "51", label: "Repositories" },
                { number: "20+", label: "Projects Built" },
              ].map(({ number, label }) => (
                <div key={label}>
                  <div
                    className="font-display text-3xl font-semibold text-gradient"
                  >
                    {number}
                  </div>
                  <div
                    className="text-xs mt-1"
                    style={{
                      color: "var(--muted)",
                      fontFamily: "JetBrains Mono",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 stagger">
            {highlights.map(({ icon, title, desc }, i) => (
              <div
                key={title}
                className="reveal card-hover rounded-lg p-5 border"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--border)",
                  transitionDelay: `${0.1 * i}s`,
                }}
              >
                <div className="text-2xl mb-3">{icon}</div>
                <h3
                  className="font-medium mb-2 text-sm"
                  style={{ color: "var(--text)" }}
                >
                  {title}
                </h3>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
