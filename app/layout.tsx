import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minimal Expense Dashboard",
  description: "Track personal expenses simply and privately",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="container py-8">{children}</div>
      </body>
    </html>
  );
}
