"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FilterState, Category, CATEGORY_META, Tag } from "@/lib/types";
import { cn } from "@/lib/utils";

const CATEGORIES: Category[] = [
  "Groceries",
  "Dining",
  "Transport",
  "Entertainment",
  "Shopping",
  "Bills",
  "Income",
];

const DATE_OPTIONS: { value: FilterState["dateRange"]; label: string }[] = [
  { value: "all", label: "All time" },
  { value: "this-week", label: "This week" },
  { value: "this-month", label: "This month" },
  { value: "last-month", label: "Last month" },
];

interface Props {
  open: boolean;
  filter: FilterState;
  allTags: Tag[];
  onClose: () => void;
  onChange: (f: FilterState) => void;
}

export function FilterDrawer({ open, filter, allTags, onClose, onChange }: Props) {
  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleCategory = (c: Category) => {
    const next = filter.categories.includes(c)
      ? filter.categories.filter((x) => x !== c)
      : [...filter.categories, c];
    onChange({ ...filter, categories: next });
  };

  const toggleTag = (id: string) => {
    const next = filter.tags.includes(id)
      ? filter.tags.filter((x) => x !== id)
      : [...filter.tags, id];
    onChange({ ...filter, tags: next });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className="fixed bottom-0 left-0 right-0 z-50 max-w-sm mx-auto bg-white rounded-t-3xl safe-bottom"
            style={{ maxHeight: "85vh" }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-border" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-2 pb-3 border-b border-border">
              <h2 className="text-base font-bold text-warm-brown">Filters</h2>
              <button
                onClick={onClose}
                className="text-sm font-semibold text-gold-dark"
              >
                Done
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto" style={{ maxHeight: "calc(85vh - 80px)" }}>
              <div className="px-5 py-4 space-y-6">

                {/* Date range */}
                <section>
                  <p className="text-xs font-semibold text-warm-gray uppercase tracking-wider mb-3">
                    Date Range
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {DATE_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() =>
                          onChange({ ...filter, dateRange: opt.value })
                        }
                        className={cn(
                          "py-2.5 px-3 rounded-xl text-sm font-medium border transition-all text-left",
                          filter.dateRange === opt.value
                            ? "bg-gold border-gold-dark text-amber-950"
                            : "bg-muted border-transparent text-warm-gray"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Categories */}
                <section>
                  <p className="text-xs font-semibold text-warm-gray uppercase tracking-wider mb-3">
                    Categories
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((c) => {
                      const meta = CATEGORY_META[c];
                      const active = filter.categories.includes(c);
                      return (
                        <button
                          key={c}
                          onClick={() => toggleCategory(c)}
                          className={cn(
                            "flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-all",
                            active
                              ? "bg-gold/20 border-gold text-warm-brown"
                              : "bg-muted border-transparent text-warm-gray"
                          )}
                        >
                          <span>{meta.emoji}</span>
                          <span>{c}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Amount range */}
                <section>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-warm-gray uppercase tracking-wider">
                      Amount
                    </p>
                    <p className="text-xs text-warm-gray font-medium">
                      ${filter.minAmount} – ${filter.maxAmount === 2000 ? "2000+" : filter.maxAmount}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-warm-gray mb-1 block">Min ${filter.minAmount}</label>
                      <input
                        type="range"
                        min={0}
                        max={2000}
                        step={10}
                        value={filter.minAmount}
                        onChange={(e) =>
                          onChange({
                            ...filter,
                            minAmount: Number(e.target.value),
                          })
                        }
                        className="w-full accent-amber-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-warm-gray mb-1 block">Max ${filter.maxAmount}</label>
                      <input
                        type="range"
                        min={0}
                        max={2000}
                        step={10}
                        value={filter.maxAmount}
                        onChange={(e) =>
                          onChange({
                            ...filter,
                            maxAmount: Number(e.target.value),
                          })
                        }
                        className="w-full accent-amber-500"
                      />
                    </div>
                  </div>
                </section>

                {/* Tags */}
                {allTags.length > 0 && (
                  <section>
                    <p className="text-xs font-semibold text-warm-gray uppercase tracking-wider mb-3">
                      Tags
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {allTags.map((tag) => {
                        const active = filter.tags.includes(tag.id);
                        return (
                          <button
                            key={tag.id}
                            onClick={() => toggleTag(tag.id)}
                            className={cn(
                              "flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-all",
                              active
                                ? "text-white border-transparent"
                                : "bg-muted border-transparent text-warm-gray"
                            )}
                            style={
                              active ? { backgroundColor: tag.color } : {}
                            }
                          >
                            {tag.emoji && <span>{tag.emoji}</span>}
                            <span>{tag.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Pending toggle */}
                <section className="flex items-center justify-between py-1">
                  <div>
                    <p className="text-sm font-semibold text-warm-brown">
                      Show pending
                    </p>
                    <p className="text-xs text-warm-gray">
                      Include uncleared transactions
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      onChange({ ...filter, showPending: !filter.showPending })
                    }
                    className={cn(
                      "w-12 h-6 rounded-full transition-colors relative",
                      filter.showPending ? "bg-gold" : "bg-border"
                    )}
                  >
                    <motion.div
                      animate={{ x: filter.showPending ? 24 : 2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </section>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
