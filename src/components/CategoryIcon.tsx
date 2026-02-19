"use client";

import { Category, CATEGORY_META } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  category: Category;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "w-8 h-8 text-base",
  md: "w-10 h-10 text-xl",
  lg: "w-12 h-12 text-2xl",
};

export function CategoryIcon({ category, size = "md" }: Props) {
  const meta = CATEGORY_META[category];
  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center flex-shrink-0",
        meta.bg,
        sizes[size]
      )}
    >
      <span role="img" aria-label={meta.label}>
        {meta.emoji}
      </span>
    </div>
  );
}
