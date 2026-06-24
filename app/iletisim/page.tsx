import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "İletişim | Özkaya Jeoloji İnşaat",
  description:
    "İskenderun, Hatay merkezli Özkaya Jeoloji İnşaat ile iletişime geçin.",
};

export default function IletisimPage() {
  return (
    <main className="relative bg-sky">
      <Navbar />
      <div className="pt-24" />
      <Contact />
      <Footer />
    </main>
  );
}
