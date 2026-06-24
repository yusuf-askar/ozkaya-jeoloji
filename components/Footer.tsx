import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-sky">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <Logo className="h-10 w-auto" />
        <p className="text-xs text-ink/50">
          © 2024 Özkaya Jeoloji İnşaat. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
