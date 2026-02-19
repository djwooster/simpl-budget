"use client";

import { useState, useEffect, useCallback } from "react";
import { Tag, DEFAULT_TAGS } from "@/lib/types";

const TAGS_KEY = "simpl_tags";
const TX_TAGS_KEY = "simpl_tx_tags";

function loadTags(): Tag[] {
  if (typeof window === "undefined") return DEFAULT_TAGS;
  try {
    const stored = localStorage.getItem(TAGS_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_TAGS;
  } catch {
    return DEFAULT_TAGS;
  }
}

function loadTxTags(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(TX_TAGS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function useTags() {
  const [tags, setTags] = useState<Tag[]>(DEFAULT_TAGS);
  const [txTags, setTxTags] = useState<Record<string, string[]>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTags(loadTags());
    setTxTags(loadTxTags());
    setMounted(true);
  }, []);

  const saveTags = useCallback((next: Tag[]) => {
    setTags(next);
    if (typeof window !== "undefined") {
      localStorage.setItem(TAGS_KEY, JSON.stringify(next));
    }
  }, []);

  const saveTxTags = useCallback((next: Record<string, string[]>) => {
    setTxTags(next);
    if (typeof window !== "undefined") {
      localStorage.setItem(TX_TAGS_KEY, JSON.stringify(next));
    }
  }, []);

  const addTag = useCallback(
    (tag: Omit<Tag, "id">) => {
      const newTag: Tag = {
        ...tag,
        id: `tag_${Date.now()}_${Math.random().toString(36).slice(2)}`,
      };
      saveTags([...tags, newTag]);
      return newTag;
    },
    [tags, saveTags]
  );

  const removeTag = useCallback(
    (id: string) => {
      saveTags(tags.filter((t) => t.id !== id));
      // Also remove from all transactions
      const next: Record<string, string[]> = {};
      for (const [txId, tagIds] of Object.entries(txTags)) {
        next[txId] = tagIds.filter((tid) => tid !== id);
      }
      saveTxTags(next);
    },
    [tags, txTags, saveTags, saveTxTags]
  );

  const getTagsForTransaction = useCallback(
    (txId: string): Tag[] => {
      const ids = txTags[txId] ?? [];
      return ids.map((id) => tags.find((t) => t.id === id)).filter(Boolean) as Tag[];
    },
    [tags, txTags]
  );

  const toggleTagOnTransaction = useCallback(
    (txId: string, tagId: string) => {
      const current = txTags[txId] ?? [];
      const next = current.includes(tagId)
        ? current.filter((id) => id !== tagId)
        : [...current, tagId];
      saveTxTags({ ...txTags, [txId]: next });
    },
    [txTags, saveTxTags]
  );

  const setTagsOnTransaction = useCallback(
    (txId: string, tagIds: string[]) => {
      saveTxTags({ ...txTags, [txId]: tagIds });
    },
    [txTags, saveTxTags]
  );

  return {
    tags,
    txTags,
    mounted,
    addTag,
    removeTag,
    getTagsForTransaction,
    toggleTagOnTransaction,
    setTagsOnTransaction,
  };
}
