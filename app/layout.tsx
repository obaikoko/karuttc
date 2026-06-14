import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Karu Table Tennis Club | Karu, Abuja", template: "%s | Karu TTC" },
  description: "Karu Table Tennis Club — Abuja's home for table tennis, behind World Gate Shopping Centre, Karu. All levels welcome.",
  keywords: ["table tennis", "ping pong", "Karu", "Abuja", "Nigeria", "sports club"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
