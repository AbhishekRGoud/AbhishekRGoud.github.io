import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abhishek Goud — Backend Engineer",
  description:
    "Abhishek Goud is a backend engineer focused on Laravel, PHP, Node.js, Python, API architecture, and reliable application systems.",
  applicationName: "Abhishek Goud Portfolio",
  openGraph: {
    title: "Abhishek Goud — Backend Engineer",
    description:
      "Backend engineering, API architecture, integrations, and dependable application systems.",
    type: "website",
    url: "https://abhishekrgoud.github.io/",
  },
  alternates: {
    canonical: "https://abhishekrgoud.github.io/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10120f",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
