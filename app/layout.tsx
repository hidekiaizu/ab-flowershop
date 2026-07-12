import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A&B Flower Shop | Fresh flowers, delivered today",
  description: "Hand-arranged flowers and same-day delivery from A&B Flower Shop.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
