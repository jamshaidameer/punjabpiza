// src/app/components/PizzaCard.tsx
import Link from "next/link";
import AddToCartButton from "././AddToCartButton";
import type { Pizza } from "../types";

export default function PizzaCard({ pizza }: { pizza: Pizza }) {
  return (
    <div className="border rounded-xl shadow hover:shadow-lg transition overflow-hidden bg-white">
      <img src={pizza.image} alt={pizza.name} className="w-full h-48 object-cover rounded-t-xl" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{pizza.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{pizza.description}</p>
        <div className="flex items-center justify-between">
          <div className="text-red-600 font-bold">Rs {pizza.price}</div>
          <div className="flex items-center gap-2">
            <Link href={`/menu/${pizza.id}`} className="inline-block px-3 py-1 rounded bg-gray-100 hover:bg-gray-200">
              View
            </Link>
            <AddToCartButton pizza={pizza} />
          </div>
        </div>
      </div>
    </div>
  );
}
