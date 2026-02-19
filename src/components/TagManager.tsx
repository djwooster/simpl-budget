"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tag, TAG_COLORS } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  tags: Tag[];
  onAdd: (tag: Omit<Tag, "id">) => void;
  onRemove: (id: string) => void;
}

const EMOJIS = ["🏠", "✈️", "💊", "🎓", "🎁", "🍕", "🎮", "💪", "🌱", "⭐"];

export function TagManager({ tags, onAdd, onRemove }: Props) {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState(TAG_COLORS[0]);
  const [emoji, setEmoji] = useState("⭐");

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd({ name: name.trim(), color, emoji });
    setName("");
    setColor(TAG_COLORS[0]);
    setEmoji("⭐");
    setIsAdding(false);
  };

  return (
    <div>
      {/* Existing tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {tags.map((tag) => (
          <motion.div
            key={tag.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-white"
            style={{ backgroundColor: tag.color }}
          >
            {tag.emoji && <span>{tag.emoji}</span>}
            <span>{tag.name}</span>
            <button
              onClick={() => onRemove(tag.id)}
              className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center ml-0.5"
            >
              <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Add new */}
      <AnimatePresence>
        {!isAdding ? (
          <motion.button
            key="add-btn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 text-sm font-medium text-gold-dark border border-dashed border-gold rounded-full px-3 py-1.5"
          >
            <span>+</span> New tag
          </motion.button>
        ) : (
          <motion.div
            key="add-form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-muted rounded-2xl p-4 space-y-3 overflow-hidden"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tag name…"
                maxLength={20}
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAdd();
                  if (e.key === "Escape") setIsAdding(false);
                }}
                className="flex-1 bg-white border border-border rounded-xl px-3 py-2 text-sm text-warm-brown outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>

            {/* Emoji picker */}
            <div>
              <p className="text-xs text-warm-gray mb-2">Emoji</p>
              <div className="flex gap-1.5 flex-wrap">
                {EMOJIS.map((e) => (
                  <button
                    key={e}
                    onClick={() => setEmoji(e)}
                    className={cn(
                      "w-8 h-8 rounded-lg text-base transition-all",
                      emoji === e
                        ? "bg-gold/30 ring-2 ring-gold"
                        : "bg-white hover:bg-gold/10"
                    )}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>

            {/* Color picker */}
            <div>
              <p className="text-xs text-warm-gray mb-2">Color</p>
              <div className="flex gap-2 flex-wrap">
                {TAG_COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={cn(
                      "w-7 h-7 rounded-full transition-transform",
                      color === c ? "ring-2 ring-offset-2 ring-warm-brown scale-110" : ""
                    )}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setIsAdding(false)}
                className="flex-1 py-2 text-sm font-medium text-warm-gray bg-white rounded-xl border border-border"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                disabled={!name.trim()}
                className="flex-1 py-2 text-sm font-medium text-amber-950 bg-gold rounded-xl disabled:opacity-40"
              >
                Add tag
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
