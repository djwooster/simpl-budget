"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FilterState, Category, CATEGORY_META, Tag } from "@/lib/types";

interface Props {
  filter: FilterState;
  allTags: Tag[];
  onRemoveCategory: (c: Category) => void;
  onRemoveDateRange: () => void;
  onRemoveTag: (id: string) => void;
  onRemovePending: () => void;
  onClearAll: () => void;
}

const DATE_LABELS: Record<string, string> = {
  "this-week": "This week",
  "this-month": "This month",
  "last-month": "Last month",
};

export function FilterChips({
  filter,
  allTags,
  onRemoveCategory,
  onRemoveDateRange,
  onRemoveTag,
  onRemovePending,
  onClearAll,
}: Props) {
  const hasAny =
    filter.categories.length > 0 ||
    filter.dateRange !== "all" ||
    filter.tags.length > 0 ||
    filter.minAmount > 0 ||
    filter.maxAmount < 2000 ||
    filter.showPending;

  if (!hasAny) return null;

  return (
    <div className="px-4 mt-3">
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        <AnimatePresence mode="popLayout">
          {filter.dateRange !== "all" && (
            <Chip
              key="date"
              label={DATE_LABELS[filter.dateRange]}
              onRemove={onRemoveDateRange}
              color="bg-sage/20 text-sage-dark"
            />
          )}
          {filter.categories.map((c) => (
            <Chip
              key={c}
              label={`${CATEGORY_META[c].emoji} ${c}`}
              onRemove={() => onRemoveCategory(c)}
              color="bg-gold/20 text-gold-dark"
            />
          ))}
          {filter.tags.map((id) => {
            const tag = allTags.find((t) => t.id === id);
            if (!tag) return null;
            return (
              <Chip
                key={id}
                label={`${tag.emoji ?? ""} ${tag.name}`}
                onRemove={() => onRemoveTag(id)}
                color="text-white"
                style={{ backgroundColor: tag.color + "99" }}
              />
            );
          })}
          {(filter.minAmount > 0 || filter.maxAmount < 2000) && (
            <Chip
              key="amount"
              label={`$${filter.minAmount}–$${filter.maxAmount}`}
              onRemove={() => {}}
              color="bg-terra/20 text-terra-dark"
            />
          )}
          {filter.showPending && (
            <Chip
              key="pending"
              label="Pending"
              onRemove={onRemovePending}
              color="bg-amber-100 text-amber-700"
            />
          )}
          <motion.button
            key="clear"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={onClearAll}
            className="flex-shrink-0 text-xs text-warm-gray underline underline-offset-2 px-1 py-2"
          >
            Clear all
          </motion.button>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Chip({
  label,
  onRemove,
  color,
  style,
}: {
  label: string;
  onRemove: () => void;
  color: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, x: -8 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.8, x: -8 }}
      transition={{ duration: 0.18 }}
      className={`flex-shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${color}`}
      style={style}
    >
      <span>{label}</span>
      <button
        onClick={onRemove}
        className="w-3.5 h-3.5 rounded-full flex items-center justify-center opacity-70 hover:opacity-100"
      >
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </motion.div>
  );
}
