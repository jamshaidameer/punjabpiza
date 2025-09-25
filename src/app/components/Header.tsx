// src/app/components/Header.tsx
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Punjab Pizza Club" className="w-10 h-10 object-contain" />
          <div>
            <div className="text-lg font-bold">Punjab Pizza Club</div>
            <div className="text-sm text-gray-500">Fresh. Hot. Delivered.</div>
          </div>
        </div>
        <Navbar />
      </div>
    </header>
  );
}
