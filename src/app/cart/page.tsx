// src/app/cart/page.tsx
"use client";

import { useEffect, useState } from "react";
import type { CartItem } from "../types";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("ppc_cart");
    if (raw) setCart(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem("ppc_cart", JSON.stringify(cart));
  }, [cart]);

  const changeQty = (index: number, qty: number) => {
    if (qty < 1) return;
    setCart((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], qty };
      return copy;
    });
  };

  const removeItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const total = cart.reduce((s, it) => s + it.pizza.price * it.qty, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty. Visit our <a href="/menu" className="text-red-600">menu</a> to order.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 border p-4 rounded-lg bg-white">
                <img src={item.pizza.image} alt={item.pizza.name} className="w-24 h-24 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.pizza.name}</h3>
                  <p className="text-sm text-gray-600">Rs {item.pizza.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => changeQty(idx, item.qty - 1)}
                    className="px-3 py-1 rounded bg-gray-200"
                  >
                    −
                  </button>
                  <span className="px-2">{item.qty}</span>
                  <button
                    onClick={() => changeQty(idx, item.qty + 1)}
                    className="px-3 py-1 rounded bg-gray-200"
                  >
                    +
                  </button>
                </div>
                <div className="text-right">
                  <p className="font-semibold">Rs {item.pizza.price * item.qty}</p>
                  <button onClick={() => removeItem(idx)} className="text-sm text-red-600 mt-2">Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 text-right">
            <p className="text-xl font-bold">Total: Rs {total}</p>
            <button
              onClick={() => {
                alert(`Checkout - Total: Rs ${total}\n(Checkout not implemented in demo)`);
                setCart([]);
                localStorage.removeItem("ppc_cart");
              }}
              className="mt-4 bg-red-600 text-white px-6 py-3 rounded-lg shadow hover:scale-105 transition"
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
