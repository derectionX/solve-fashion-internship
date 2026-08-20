"use client";

import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const solveButtonVariants = cva(
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap border text-[0.7rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        solid: "border-primary bg-primary text-primary-foreground hover:text-primary",
        outline: "border-current bg-transparent text-foreground hover:text-background",
        light: "border-current bg-transparent text-foreground hover:text-primary",
      },
      size: {
        default: "px-8 py-4",
        sm: "px-5 py-3",
      },
    },
    defaultVariants: { variant: "solid", size: "default" },
  },
);

const fillClass = {
  solid: "bg-primary-foreground",
  outline: "bg-foreground",
  light: "bg-foreground",
} as const;

type Props = ComponentProps<"a"> &
  VariantProps<typeof solveButtonVariants> & { as?: "a" | "button" };

export function SolveButton({
  className,
  variant = "solid",
  size,
  children,
  as = "a",
  ...props
}: Props) {
  const Comp = as as "a";
  return (
    <Comp className={cn(solveButtonVariants({ variant, size }), className)} {...props}>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100",
          fillClass[variant ?? "solid"],
        )}
      />
      <span className="relative">{children}</span>
    </Comp>
  );
}
