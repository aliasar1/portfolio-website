"use client";

import { useEffect, useRef } from "react";

const projects = [
  {
    title: "Hotel Management System",
    description:
      "A comprehensive hotel management system to efficiently manage bookings, employees, rooms, services, and hotels in order to provide the best guest experience.",
    tags: ["C#", ".NET", "SQL", "Desktop"],
    stars: 76,
    forks: 20,
    href: "https://github.com/aliasar1/Hotel-Management-System",
    featured: true,
  },
  {
    title: "DDoS Detection (SDN)",
    description:
      "Implementation of a DDoS attack detection system using Software-Defined Networking (SDN). Leverages machine learning to identify and mitigate network threats.",
    tags: ["Python", "Jupyter", "ML", "Networking"],
    stars: 17,
    forks: 3,
    href: "https://github.com/aliasar1/DDoS-Detection-SDN",
    featured: true,
  },
  {
    title: "Event Management App",
    description:
      "Flutter app enabling organizers to manage events, participants, and QR code-based check-ins. Built with GetX state management and Firebase.",
    tags: ["Flutter", "Firebase", "GetX", "QR"],
    stars: 10,
    forks: 2,
    href: "https://github.com/aliasar1/Event-Management-App",
  },
  {
    title: "E-Commerce Store App",
    description:
      "Full-featured e-commerce mobile app with Light/Dark Mode, built with Flutter and Firebase. Follows MVC design pattern with GetX state management.",
    tags: ["Flutter", "Firebase", "MVC", "Dark Mode"],
    stars: 6,
    forks: 1,
    href: "https://github.com/aliasar1/E-Commerce-Store-App",
  },
  {
    title: "WhatsApp UI Clone",
    description:
      "Pixel-perfect WhatsApp UI clone built in Flutter supporting both dark and light themes. Demonstrates advanced Flutter UI capabilities.",
    tags: ["Flutter", "Dart", "UI/UX"],
    stars: 6,
    forks: 2,
    href: "https://github.com/aliasar1/WhatsApp-UI-Clone",
  },
  {
    title: "HMS Documentation",
    description:
      "Complete software documentation for the Hotel Management System, including system architecture, UML diagrams, and technical specifications.",
    tags: ["Documentation", "SRS", "UML"],
    stars: 12,
    forks: 3,
    href: "https://github.com/aliasar1/Hotel-Management-System-Documentation",
  },
];

function StarIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ color: "var(--accent)" }}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ForkIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      style={{ color: "var(--muted)" }}
    >
      <circle cx="12" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9v1a2 2 0 01-2 2H8a2 2 0 01-2-2V9M12 12v3" />
    </svg>
  );
}

export default function Projects() {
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
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" ref={ref} className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <div className="reveal section-label mb-4">03 / projects</div>
            <div
              className="reveal section-divider"
              style={{ transitionDelay: "0.05s" }}
            />
            <h2
              className="reveal font-display text-4xl md:text-5xl leading-tight"
              style={{ color: "var(--text)", transitionDelay: "0.1s" }}
            >
              Selected <em className="not-italic text-gradient">work</em>
            </h2>
          </div>
          <a
            href="https://github.com/aliasar1?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal btn-outline self-start sm:self-auto"
            style={{ transitionDelay: "0.2s" }}
          >
            All repositories ↗
          </a>
        </div>

        {/* Featured projects (large) */}
        <div className="grid md:grid-cols-2 gap-6 mb-6 stagger">
          {featured.map(({ title, description, tags, stars, forks, href }, i) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal card-hover rounded-xl p-7 border block"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
                textDecoration: "none",
                transitionDelay: `${0.1 * i}s`,
              }}
            >
              {/* Top bar */}
              <div className="flex items-start justify-between mb-5">
                <div
                  className="p-2.5 rounded-lg"
                  style={{
                    background: "rgba(232, 168, 56, 0.1)",
                    border: "1px solid rgba(232, 168, 56, 0.2)",
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    style={{ color: "var(--accent)" }}
                  >
                    <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
                  </svg>
                </div>
                <div className="flex items-center gap-3 text-xs" style={{ color: "var(--muted)" }}>
                  <span className="flex items-center gap-1">
                    <StarIcon /> {stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <ForkIcon /> {forks}
                  </span>
                </div>
              </div>

              <h3
                className="font-display text-xl font-medium mb-3"
                style={{ color: "var(--text)" }}
              >
                {title}
              </h3>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "var(--text-dim)" }}
              >
                {description}
              </p>

              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        {/* Smaller project cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 stagger">
          {rest.map(({ title, description, tags, stars, forks, href }, i) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal card-hover rounded-xl p-5 border block"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
                textDecoration: "none",
                transitionDelay: `${0.1 * i}s`,
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  style={{ color: "var(--accent)" }}
                >
                  <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
                </svg>
                <span
                  className="flex items-center gap-1 text-xs"
                  style={{ color: "var(--muted)" }}
                >
                  <StarIcon /> {stars}
                </span>
              </div>

              <h3
                className="font-medium text-sm mb-2"
                style={{ color: "var(--text)" }}
              >
                {title}
              </h3>
              <p
                className="text-xs leading-relaxed mb-4"
                style={{ color: "var(--muted)" }}
              >
                {description.substring(0, 100)}...
              </p>

              <div className="flex flex-wrap gap-1">
                {tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="project-tag"
                    style={{ fontSize: "0.6rem" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
