"use client";

// IMPORTANT: this component must NOT import from @react-three/drei.
// It is plain DOM so it can render instantly before any 3D code loads.
import { useEffect, useState } from "react";
import Logo from "./Logo";

export default function LoadingScreen({ visible }: { visible: boolean }) {
  // Keep mounted for one transition after `visible` flips to false, then remove.
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (!visible) {
      const t = setTimeout(() => setMounted(false), 700);
      return () => clearTimeout(t);
    }
    setMounted(true);
  }, [visible]);

  if (!mounted) return null;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-sky transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <Logo className="h-12 w-auto" />
      <div className="mt-8 h-9 w-9">
        <div className="h-9 w-9 rounded-full border-2 border-cream border-t-copper animate-[spin_0.9s_linear_infinite]" />
      </div>
      <p className="mt-6 text-xs font-medium tracking-[0.3em] text-ink/55 uppercase">
        Model Yükleniyor
      </p>
    </div>
  );
}
