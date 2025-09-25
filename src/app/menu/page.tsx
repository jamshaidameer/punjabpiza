// src/app/menu/page.tsx
import PizzaCard from "../components/PizzaCard";
import type { Pizza } from "../types";

const pizzas: Pizza[] = [
  { id: 1, name: "Margherita", price: 799, image: "/margherita.jpg", description: "Classic cheese & tomato" },
  { id: 2, name: "Pepperoni", price: 999, image: "/pepperoni.jpg", description: "Spicy pepperoni slices" },
  { id: 3, name: "BBQ Chicken", price: 1199, image: "/bbq-chicken.jpg", description: "Smokey BBQ chicken" },
];

export default function MenuPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Menu</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {pizzas.map((p) => (
          <PizzaCard key={p.id} pizza={p} />
        ))}
      </div>
    </div>
  );
}
