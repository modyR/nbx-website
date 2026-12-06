import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface GradientButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "dark";
  className?: string;
  arrow?: boolean;
}

export function GradientButton({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = false,
}: GradientButtonProps) {
  const base =
    "inline-flex h-12 sm:h-13 items-center justify-center gap-2 rounded-full px-6 sm:px-8 text-[0.8125rem] sm:text-sm font-semibold transition-all duration-300";

  const variants = {
    primary: `${base} bg-accent text-white hover:bg-accent-deep hover:shadow-lg hover:shadow-accent/20`,
    outline: `${base} border-2 border-text-heading bg-transparent text-text-heading hover:bg-text-heading hover:text-white`,
    dark: `${base} bg-text-heading text-white hover:bg-black`,
  };

  return (
    <Link href={href} className={`${variants[variant]} ${className}`}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4" />}
    </Link>
  );
}
