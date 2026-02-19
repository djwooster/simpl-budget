"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onFilterPress: () => void;
  activeFilterCount: number;
}

export function SearchBar({
  value,
  onChange,
  onFilterPress,
  activeFilterCount,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex gap-2 px-4 mt-4">
      {/* Search input */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex-1 relative"
      >
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="text-warm-gray"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search transactions…"
          className="w-full pl-9 pr-4 py-3 text-sm bg-white border border-border rounded-2xl outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all placeholder:text-warm-gray/60 text-warm-brown"
        />
        {value && (
          <button
            onClick={() => {
              onChange("");
              inputRef.current?.focus();
            }}
            className="absolute inset-y-0 right-3 flex items-center text-warm-gray"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth={2} fill="none" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </motion.div>

      {/* Filter button */}
      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        onClick={onFilterPress}
        className="relative flex-shrink-0 w-12 h-12 bg-white border border-border rounded-2xl flex items-center justify-center shadow-sm active:scale-95 transition-transform"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          className="text-warm-brown"
        >
          <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
        </svg>
        {activeFilterCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-terra text-white text-[10px] font-bold rounded-full flex items-center justify-center"
          >
            {activeFilterCount}
          </motion.span>
        )}
      </motion.button>
    </div>
  );
}
