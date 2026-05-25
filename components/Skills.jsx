"use client";

import { useEffect, useRef } from "react";

const categories = [
  {
    name: "Core",
    skills: ["Flutter", "Dart", "Node.js", "TypeScript", "Firebase"],
  },
  {
    name: "Backend & Database",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Express.js", "GraphQL"],
  },
  {
    name: "Tools & DevOps",
    skills: ["Git", "Postman", "Python", "Java", "Puppeteer"],
  },
  {
    name: "Concepts",
    skills: [
      "MVC Architecture",
      "RESTful APIs",
      "GetX / State Mgmt",
      "Real-time Systems",
      "System Design",
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) =>
              el.classList.add("visible")
            );
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 md:py-32"
      style={{ background: "var(--surface)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <div className="reveal section-label mb-4">02 / skills</div>
          <div
            className="reveal section-divider"
            style={{ transitionDelay: "0.05s" }}
          />
          <h2
            className="reveal font-display text-4xl md:text-5xl leading-tight"
            style={{ color: "var(--text)", transitionDelay: "0.1s" }}
          >
            My <em className="not-italic text-gradient">tech stack</em>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
          {categories.map(({ name, skills }, i) => (
            <div
              key={name}
              className="reveal rounded-lg p-6 border"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
                transitionDelay: `${0.12 * i}s`,
              }}
            >
              <h3
                className="text-xs mb-5 uppercase tracking-widest"
                style={{
                  color: "var(--accent)",
                  fontFamily: "JetBrains Mono",
                  opacity: 0.8,
                }}
              >
                {name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy */}
        <div
          className="reveal mt-16 p-8 rounded-lg border relative overflow-hidden"
          style={{
            borderColor: "rgba(232, 168, 56, 0.2)",
            background:
              "linear-gradient(135deg, rgba(232, 168, 56, 0.04) 0%, transparent 60%)",
            transitionDelay: "0.5s",
          }}
        >
          <div
            className="absolute top-6 right-8 text-6xl font-display"
            style={{ color: "rgba(232, 168, 56, 0.06)", userSelect: "none" }}
          >
            "
          </div>
          <p
            className="font-display text-xl md:text-2xl italic"
            style={{ color: "var(--text-dim)", maxWidth: "600px" }}
          >
            "Build systems that scale, code that lasts, and products users
            love."
          </p>
          <div
            className="mt-3 text-xs"
            style={{
              color: "var(--muted)",
              fontFamily: "JetBrains Mono",
              letterSpacing: "0.1em",
            }}
          >
            — philosophy
          </div>
        </div>
      </div>
    </section>
  );
}
