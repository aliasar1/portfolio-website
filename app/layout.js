import "./globals.css";

export const metadata = {
  title: "Ali Asar Khowaja — Flutter Developer & Backend Engineer",
  description:
    "Portfolio of Ali Asar Khowaja — Full Stack App Developer & Backend Engineer based in Karachi, Pakistan. 3+ years building scalable apps with Flutter, Firebase, Node.js, and more.",
  keywords: [
    "Flutter Developer",
    "Backend Engineer",
    "Full Stack",
    "Karachi",
    "Ali Asar Khowaja",
    "Mobile App Developer",
    "Node.js",
    "Firebase",
  ],
  authors: [{ name: "Ali Asar Khowaja" }],
  openGraph: {
    title: "Ali Asar Khowaja — Flutter Developer & Backend Engineer",
    description:
      "Full Stack App Developer & Backend Engineer based in Karachi, Pakistan.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="noise-bg antialiased">{children}</body>
    </html>
  );
}
