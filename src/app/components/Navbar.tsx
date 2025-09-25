// src/app/components/Navbar.tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center gap-6">
      <Link href="/" className="hover:text-red-600">Home</Link>
      <Link href="/menu" className="hover:text-red-600">Menu</Link>
      <Link href="/cart" className="hover:text-red-600">Cart</Link>
      <Link href="/about" className="hover:text-red-600">About</Link>
      <Link href="/contact" className="hover:text-red-600">Contact</Link>
    </nav>
  );
}
