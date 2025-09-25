// src/app/menu/[id]/page.tsx
import { notFound } from "next/navigation";
import AddToCartButton from "../../components/AddToCartButton";
import type { Pizza } from "../../types";

const allPizzas: Pizza[] = [
  { id: 1, name: "Margherita", price: 799, image: "/margherita.jpg", description: "Classic cheese & tomato" },
  { id: 2, name: "Pepperoni", price: 999, image: "/pepperoni.jpg", description: "Spicy pepperoni slices" },
  { id: 3, name: "BBQ Chicken", price: 1199, image: "/bbq-chicken.jpg", description: "Smokey BBQ chicken" },
];

export default function PizzaDetail({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  const pizza = allPizzas.find((p) => p.id === id);
  if (!pizza) return notFound();

  return (
    <div className="max-w-3xl mx-auto">
      <img src={pizza.image} alt={pizza.name} className="w-full h-64 object-cover rounded-xl mb-6" />
      <h1 className="text-4xl font-bold mb-2">{pizza.name}</h1>
      <p className="text-gray-600 mb-4">{pizza.description}</p>
      <p className="text-2xl font-semibold mb-4">Rs {pizza.price}</p>
      <AddToCartButton pizza={pizza} />
    </div>
  );
}
