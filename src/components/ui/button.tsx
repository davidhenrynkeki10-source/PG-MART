import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary: "bg-[#F15A24] text-white shadow-lg shadow-orange-200 hover:bg-[#d94f20]",
  secondary: "border border-neutral-200 bg-white text-[#202020] hover:border-[#F15A24]/30 hover:bg-orange-50",
  ghost: "text-[#202020] hover:bg-neutral-100",
};

export function ButtonLink({ href, children, variant = "primary", className }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full px-5 text-sm font-bold transition",
        variants[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}
