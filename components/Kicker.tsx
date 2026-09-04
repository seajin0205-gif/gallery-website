import type { ReactNode } from "react";

type KickerProps = {
  children: ReactNode;
  className?: string;
};

export function Kicker({ children, className = "text-muted" }: KickerProps) {
  return (
    <p className={`text-xs tracking-[0.2em] uppercase ${className}`}>
      {children}
    </p>
  );
}
