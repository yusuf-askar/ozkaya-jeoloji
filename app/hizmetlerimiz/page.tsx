import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Hizmetlerimiz | Özkaya Jeoloji İnşaat",
  description:
    "Jeoloji etüdü, zemin incelemesi ve anahtar teslim inşaat hizmetleri.",
};

export default function HizmetlerimizPage() {
  return (
    <main className="relative bg-sky">
      <Navbar />
      <div className="pt-24" />
      <Services />
      <Footer />
    </main>
  );
}
