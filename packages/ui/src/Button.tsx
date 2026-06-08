import type { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export function Button({ variant = "primary", style, ...props }: ButtonProps) {
  const base = {
    padding: "8px 16px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    fontSize: 14,
  } as const;
  const colors =
    variant === "primary"
      ? { background: "#4f46e5", color: "white" }
      : { background: "#e5e7eb", color: "#111827" };
  return <button style={{ ...base, ...colors, ...style }} {...props} />;
}
