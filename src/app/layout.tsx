import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Business Manager",
  description: "A clear, secure workspace for managing your business."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}