// src/app/components/AddToCartButton.tsx
"use client";

import type { Pizza } from "../types";

export default function AddToCartButton({ pizza }: { pizza: Pizza }) {
  const handleAdd = () => {
    try {
      const raw = localStorage.getItem("ppc_cart");
      const cart = raw ? JSON.parse(raw) as { pizza: Pizza; qty: number }[] : [];
      const idx = cart.findIndex((c) => c.pizza.id === pizza.id);
      if (idx > -1) {
        cart[idx].qty += 1;
      } else {
        cart.push({ pizza, qty: 1 });
      }
      localStorage.setItem("ppc_cart", JSON.stringify(cart));
      alert(`${pizza.name} added to cart`);
    } catch (e) {
      console.error(e);
      alert("Could not add to cart");
    }
  };

  return (
    <button onClick={handleAdd} className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
      Add
    </button>
  );
}
