// src/app/page.tsx
import PizzaCard from "./components/PizzaCard";
import type { Pizza } from "./types";

const featured: Pizza[] = [
  { id: 1, name: "Margherita", price: 799, image: "/margherita.jpg", description: "Classic cheese & tomato" },
  { id: 2, name: "Pepperoni", price: 999, image: "/pepperoni.jpg", description: "Spicy pepperoni slices" },
  { id: 3, name: "BBQ Chicken", price: 1199, image: "/bbq-chicken.jpg", description: "Smokey BBQ chicken" },
];

export default function HomePage() {
  return (
    <div>
      <section className="rounded-2xl bg-gradient-to-r from-red-500 to-yellow-500 text-white p-8 shadow-xl mb-10">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-extrabold">🍕 Punjab Pizza Club</h1>
            <p className="mt-3 text-lg">Freshly baked pizzas, delivered hot to your door.</p>
            <div className="mt-6">
              <a
                href="/menu"
                className="inline-block bg-white text-red-600 px-6 py-3 rounded-lg font-medium shadow hover:scale-105 transition"
              >
                Order Now
              </a>
            </div>
          </div>
          <div className="w-full md:w-1/3">
            <img src="/margherita.jpg" alt="Featured pizza" className="w-full rounded-xl shadow-md object-cover h-56" />
          </div>
        </div>
      </section>

      <h2 className="text-2xl font-semibold mb-4">Our Specials</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {featured.map((p) => (
          <PizzaCard key={p.id} pizza={p} />
        ))}
      </div>
    </div>
  );
}
