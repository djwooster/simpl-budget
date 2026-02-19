"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Transaction, Tag } from "@/lib/types";
import { CategoryIcon } from "./CategoryIcon";
import { TagManager } from "./TagManager";
import { cn } from "@/lib/utils";

interface Props {
  transaction: Transaction | null;
  tags: Tag[];
  txTagIds: string[];
  allTags: Tag[];
  onClose: () => void;
  onToggleTag: (txId: string, tagId: string) => void;
  onAddTag: (tag: Omit<Tag, "id">) => void;
  onRemoveTag: (id: string) => void;
}

function fmt(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Math.abs(amount));
}

function formatDate(dateStr: string) {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function TransactionDetailModal({
  transaction,
  tags,
  txTagIds,
  allTags,
  onClose,
  onToggleTag,
  onAddTag,
  onRemoveTag,
}: Props) {
  const open = !!transaction;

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

  return (
    <AnimatePresence>
      {open && transaction && (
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
            className="fixed bottom-0 left-0 right-0 z-50 max-w-sm mx-auto bg-white rounded-t-3xl safe-bottom overflow-hidden"
            style={{ maxHeight: "90vh" }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full bg-border" />
            </div>

            <div className="overflow-y-auto" style={{ maxHeight: "calc(90vh - 32px)" }}>
              {/* Hero section */}
              <div className="px-6 pt-2 pb-6 text-center">
                <CategoryIcon category={transaction.category} size="lg" />
                <div className="mt-4">
                  <h2 className="text-xl font-bold text-warm-brown">
                    {transaction.merchant}
                  </h2>
                  <p className="text-sm text-warm-gray mt-0.5">
                    {transaction.category}
                  </p>
                </div>
                <div className="mt-4">
                  <p
                    className={cn(
                      "text-4xl font-bold tracking-tight",
                      transaction.amount > 0
                        ? "text-green-600"
                        : "text-warm-brown"
                    )}
                  >
                    {transaction.amount > 0 ? "+" : "-"}
                    {fmt(transaction.amount)}
                  </p>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <p className="text-sm text-warm-gray">
                      {formatDate(transaction.date)}
                    </p>
                    {transaction.status === "pending" && (
                      <span className="text-xs font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">
                        Pending
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Note */}
              {transaction.note && (
                <div className="mx-5 mb-4 px-4 py-3 bg-muted rounded-2xl">
                  <p className="text-xs font-medium text-warm-gray uppercase tracking-wider mb-1">
                    Note
                  </p>
                  <p className="text-sm text-warm-brown">{transaction.note}</p>
                </div>
              )}

              {/* Applied tags */}
              {txTagIds.length > 0 && (
                <div className="mx-5 mb-4">
                  <p className="text-xs font-medium text-warm-gray uppercase tracking-wider mb-2">
                    Tags
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {txTagIds.map((id) => {
                      const tag = allTags.find((t) => t.id === id);
                      if (!tag) return null;
                      return (
                        <button
                          key={id}
                          onClick={() => onToggleTag(transaction.id, id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-white"
                          style={{ backgroundColor: tag.color }}
                        >
                          {tag.emoji && <span>{tag.emoji}</span>}
                          {tag.name}
                          <span className="opacity-60 text-xs ml-0.5">✕</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tag quick-select */}
              <div className="mx-5 mb-4">
                <p className="text-xs font-medium text-warm-gray uppercase tracking-wider mb-2">
                  Add a tag
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {allTags
                    .filter((t) => !txTagIds.includes(t.id))
                    .map((tag) => (
                      <button
                        key={tag.id}
                        onClick={() => onToggleTag(transaction.id, tag.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border border-border text-warm-gray bg-muted hover:border-gold transition-colors"
                      >
                        {tag.emoji && <span>{tag.emoji}</span>}
                        {tag.name}
                      </button>
                    ))}
                </div>

                {/* Create new tag inline */}
                <TagManager
                  tags={[]}
                  onAdd={onAddTag}
                  onRemove={onRemoveTag}
                />
              </div>

              {/* Close button */}
              <div className="px-5 pb-6">
                <button
                  onClick={onClose}
                  className="w-full py-3.5 text-sm font-semibold text-warm-brown bg-muted rounded-2xl"
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
