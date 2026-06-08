import type { PropsWithChildren } from "react";

export interface CardProps {
  title?: string;
}

export function Card({ title, children }: PropsWithChildren<CardProps>) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        padding: 16,
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
      }}
    >
      {title ? <h3 style={{ margin: "0 0 8px" }}>{title}</h3> : null}
      {children}
    </div>
  );
}
