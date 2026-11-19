import type { Metadata, Viewport } from "next";
import { DM_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], style: ["normal", "italic"], variable: "--font-display" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://dereckquock.com"),
  title: { default: "Dereck Quock", template: "%s · Dereck Quock" },
  description: "Dereck Quock builds things that help people. Now, projects, writing, journey, recs and socials.",
};

export const viewport: Viewport = { themeColor: "#1c5636" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
