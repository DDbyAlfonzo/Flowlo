import type { ReactNode } from "react";

/* Full-page light surface for screens that sit outside the app shell
   (legal pages, public tracking). `.flowlo-light` remaps the legacy tokens. */
export function LightPage({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flowlo-light min-h-screen bg-[#f4f7fa] ${className}`}>
      {children}
    </div>
  );
}
