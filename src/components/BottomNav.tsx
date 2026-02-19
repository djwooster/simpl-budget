"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    href: "/",
    label: "Home",
    icon: (active: boolean) => (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={active ? 0 : 1.8}
        className="transition-all"
      >
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        <path d="M9 21V12h6v9" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    href: "/reports",
    label: "Reports",
    icon: (active: boolean) => (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        className="transition-all"
      >
        <rect
          x="3"
          y="12"
          width="4"
          height="9"
          rx="1"
          fill={active ? "currentColor" : "none"}
        />
        <rect
          x="10"
          y="7"
          width="4"
          height="14"
          rx="1"
          fill={active ? "currentColor" : "none"}
        />
        <rect
          x="17"
          y="3"
          width="4"
          height="18"
          rx="1"
          fill={active ? "currentColor" : "none"}
        />
      </svg>
    ),
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-border safe-bottom">
      <div className="max-w-sm mx-auto flex">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex-1 flex flex-col items-center gap-1 py-3 min-h-[56px] transition-colors",
                active ? "text-warm-brown" : "text-warm-gray"
              )}
            >
              <div className="relative">
                {item.icon(active)}
                {active && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -inset-1.5 bg-gold/20 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium tracking-wide",
                  active ? "text-warm-brown" : "text-warm-gray"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
