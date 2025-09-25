// src/app/components/Button.tsx
import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
};

export default function Button({ children, onClick, className = "", type = "button" }: ButtonProps) {
  return (
    <button type={type} onClick={onClick} className={`px-6 py-2 rounded-lg shadow ${className}`}>
      {children}
    </button>
  );
}
