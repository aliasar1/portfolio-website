"use client";

import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const ref = useRef(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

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

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Open mailto with form data
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:khowajaaliasar@gmail.com?subject=${subject}&body=${body}`;
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 md:py-32"
      style={{ background: "var(--surface)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <div className="reveal section-label mb-4">04 / contact</div>
            <div
              className="reveal section-divider"
              style={{ transitionDelay: "0.05s" }}
            />
            <h2
              className="reveal font-display text-4xl md:text-5xl leading-tight mb-6"
              style={{ color: "var(--text)", transitionDelay: "0.1s" }}
            >
              Let's build{" "}
              <em className="not-italic text-gradient">together</em>
            </h2>
            <p
              className="reveal text-base leading-relaxed mb-10"
              style={{ color: "var(--text-dim)", transitionDelay: "0.2s" }}
            >
              Available for freelance projects, consulting, and full-time
              opportunities. If you have an exciting idea, let's talk.
            </p>

            <div
              className="reveal flex flex-col gap-4"
              style={{ transitionDelay: "0.3s" }}
            >
              {[
                {
                  label: "Email",
                  value: "khowajaaliasar@gmail.com",
                  href: "mailto:khowajaaliasar@gmail.com",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                },
                {
                  label: "LinkedIn",
                  value: "ali-asar-khowaja",
                  href: "https://linkedin.com/in/ali-asar-khowaja",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  ),
                },
                {
                  label: "Upwork",
                  value: "View Profile",
                  href: "https://www.upwork.com/freelancers/~01abb73fd91e8ced10",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
                    </svg>
                  ),
                },
              ].map(({ label, value, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg border transition-all duration-200"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--border)",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(232,168,56,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                  }}
                >
                  <div style={{ color: "var(--accent)" }}>{icon}</div>
                  <div>
                    <div
                      className="text-xs mb-0.5"
                      style={{
                        color: "var(--muted)",
                        fontFamily: "JetBrains Mono",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {label}
                    </div>
                    <div className="text-sm" style={{ color: "var(--text)" }}>
                      {value}
                    </div>
                  </div>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="ml-auto"
                    style={{ color: "var(--muted)" }}
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="reveal rounded-xl p-8 border"
            style={{
              background: "var(--card)",
              borderColor: "var(--border)",
              transitionDelay: "0.2s",
            }}
          >
            {status === "success" ? (
              <div className="text-center py-12">
                <div
                  className="text-4xl mb-4"
                  style={{ color: "var(--accent)" }}
                >
                  ✓
                </div>
                <h3
                  className="font-display text-xl mb-2"
                  style={{ color: "var(--text)" }}
                >
                  Message sent!
                </h3>
                <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                  Your email client should have opened. Looking forward to
                  connecting!
                </p>
                <button
                  onClick={() => setStatus(null)}
                  className="btn-outline mt-6"
                  style={{ fontSize: "0.8rem" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3
                  className="font-display text-xl mb-2"
                  style={{ color: "var(--text)" }}
                >
                  Send a message
                </h3>
                <div>
                  <label
                    className="block text-xs mb-2"
                    style={{
                      color: "var(--muted)",
                      fontFamily: "JetBrains Mono",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="contact-input"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs mb-2"
                    style={{
                      color: "var(--muted)",
                      fontFamily: "JetBrains Mono",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="contact-input"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs mb-2"
                    style={{
                      color: "var(--muted)",
                      fontFamily: "JetBrains Mono",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project..."
                    rows={5}
                    className="contact-input resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
