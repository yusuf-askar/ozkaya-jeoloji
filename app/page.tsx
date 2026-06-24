import Navbar from "@/components/Navbar";
import ScrollStory from "@/components/ScrollStory";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <ScrollStory />
      {/* Footer sits above the fixed building canvas */}
      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
