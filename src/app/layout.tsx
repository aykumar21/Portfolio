import type { Metadata, Viewport } from "next";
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
  title: "Ayush Kumar 艾佑司 | Embedded Software Engineer",
  description:
    "Embedded software engineer portfolio — edge AI, UAV/robotics, ROS 2/PX4, Jetson. Contact to collab. NIT Delhi · CCU Taiwan.",
  openGraph: {
    title: "Ayush Kumar — Edge AI & Autonomous Systems Engineer",
    description:
      "Production-oriented robotics, computer vision, and industrial analytics.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#06080d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
