import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hazeeb Marikar | Software Developer & AI/ML",
  description:
    "Hazeeb Marikar's portfolio showcasing software development, AI/ML, cloud applications, and full-stack projects.",
  openGraph: {
    title: "Hazeeb Marikar | Software Developer & AI/ML",
    description:
      "Explore my software projects, technical skills, and professional experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
