import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Ayush Kumar | Edge AI & Autonomous Systems",
  description:
    "Industrial portfolio — UAV systems, edge AI, ROS 2/PX4, EV powertrain, and data engineering. NIT Delhi · CCU Taiwan.",
  openGraph: {
    title: "Ayush Kumar — Edge AI & Autonomous Systems Engineer",
    description:
      "Production-oriented robotics, computer vision, and industrial analytics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="font-sans min-h-screen">{children}</body>
    </html>
  );
}
