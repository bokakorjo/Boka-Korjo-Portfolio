import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Boka Korjo | Software Engineer",
  description: "Portfolio of Boka Korjo, Software Engineer and full-stack developer.",
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
