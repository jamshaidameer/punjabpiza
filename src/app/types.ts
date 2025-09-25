// src/app/types.ts
export type Pizza = {
  id: number;
  name: string;
  description?: string;
  price: number; // in Rupees
  image: string;
};

export type CartItem = {
  pizza: Pizza;
  qty: number;
};
