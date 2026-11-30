import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samuel Bonnet — Développeur Full-Stack Junior",
  description:
    "CV de Samuel Bonnet, développeur full-stack junior en recherche de stage ou d'alternance à partir de mars 2027.",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1d4ed8",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
