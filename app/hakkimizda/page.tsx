import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "Hakkımızda | Özkaya Jeoloji İnşaat",
  description:
    "Jeoloji uzmanlığı ve inşaat deneyimini tek çatı altında buluşturan güvenilir iş ortağınız.",
};

export default function HakkimizdaPage() {
  return (
    <main className="relative bg-sky">
      <Navbar />
      <div className="pt-24" />
      <About />
      <Footer />
    </main>
  );
}
