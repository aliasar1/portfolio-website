export default function Footer() {
  return (
    <footer
      className="py-10 border-t"
      style={{ borderColor: "var(--border)", background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div
          className="text-sm"
          style={{ color: "var(--muted)" }}
        >
          <span className="font-display" style={{ color: "var(--text-dim)" }}>
            ali<span style={{ color: "var(--accent)" }}>.</span>
          </span>{" "}
          — Built with Next.js & Tailwind
        </div>

        <div
          className="text-xs"
          style={{
            color: "var(--muted)",
            fontFamily: "JetBrains Mono",
            letterSpacing: "0.05em",
          }}
        >
          © {new Date().getFullYear()} Ali Asar Khowaja. Karachi 🇵🇰
        </div>
      </div>
    </footer>
  );
}
