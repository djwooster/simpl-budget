"use client";

import { useState } from "react";
import { FilterState, Transaction, Category } from "@/lib/types";
import { useTags } from "@/lib/hooks/use-tags";
import { useTransactions } from "@/lib/hooks/use-transactions";
import { BalanceCard } from "@/components/BalanceCard";
import { QuickStats } from "@/components/QuickStats";
import { SearchBar } from "@/components/SearchBar";
import { FilterChips } from "@/components/FilterChips";
import { FilterDrawer } from "@/components/FilterDrawer";
import { TransactionList } from "@/components/TransactionList";
import { TransactionDetailModal } from "@/components/TransactionDetailModal";

const INITIAL_FILTER: FilterState = {
  search: "",
  dateRange: "all",
  categories: [],
  minAmount: 0,
  maxAmount: 2000,
  tags: [],
  showPending: true,
};

function countActiveFilters(f: FilterState): number {
  let count = 0;
  if (f.dateRange !== "all") count++;
  count += f.categories.length;
  count += f.tags.length;
  if (f.minAmount > 0 || f.maxAmount < 2000) count++;
  return count;
}

export default function DashboardPage() {
  const [filter, setFilter] = useState<FilterState>(INITIAL_FILTER);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const {
    tags,
    txTags,
    addTag,
    removeTag,
    getTagsForTransaction,
    toggleTagOnTransaction,
  } = useTags();

  const { grouped, stats } = useTransactions(filter, txTags);

  const txTagIds = selectedTx ? (txTags[selectedTx.id] ?? []) : [];
  const txTagObjects = selectedTx ? getTagsForTransaction(selectedTx.id) : [];

  const activeFilterCount = countActiveFilters(filter);

  return (
    <main className="min-h-screen bg-[#FAF8F3]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-12 pb-2">
        <div>
          <h1 className="text-2xl font-bold text-warm-brown">simpl.</h1>
          <p className="text-xs text-warm-gray">Feb 19, 2026</p>
        </div>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="text-warm-gray"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
          </svg>
        </button>
      </div>

      {/* Balance Card */}
      <BalanceCard
        balance={stats.balance}
        spendChange={stats.spendChange}
        thisMonthSpend={stats.thisMonthSpend}
      />

      {/* Quick Stats */}
      <QuickStats
        weekSpend={stats.weekSpend}
        biggestPurchase={stats.biggestPurchase}
        topCategory={stats.topCategory ?? undefined}
      />

      {/* Search + Filter */}
      <SearchBar
        value={filter.search}
        onChange={(v) => setFilter((f) => ({ ...f, search: v }))}
        onFilterPress={() => setFilterOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      {/* Active filter chips */}
      <FilterChips
        filter={filter}
        allTags={tags}
        onRemoveCategory={(c: Category) =>
          setFilter((f) => ({
            ...f,
            categories: f.categories.filter((x) => x !== c),
          }))
        }
        onRemoveDateRange={() =>
          setFilter((f) => ({ ...f, dateRange: "all" }))
        }
        onRemoveTag={(id: string) =>
          setFilter((f) => ({ ...f, tags: f.tags.filter((x) => x !== id) }))
        }
        onRemovePending={() => setFilter((f) => ({ ...f, showPending: false }))}
        onClearAll={() => setFilter(INITIAL_FILTER)}
      />

      {/* Section header */}
      <div className="px-5 mt-5 mb-1">
        <h2 className="text-sm font-bold text-warm-brown">Transactions</h2>
      </div>

      {/* Transaction list */}
      <TransactionList
        groups={grouped}
        txTags={txTags}
        allTags={tags}
        onTap={setSelectedTx}
        onQuickTag={setSelectedTx}
      />

      {/* Filter drawer */}
      <FilterDrawer
        open={filterOpen}
        filter={filter}
        allTags={tags}
        onClose={() => setFilterOpen(false)}
        onChange={setFilter}
      />

      {/* Transaction detail modal */}
      <TransactionDetailModal
        transaction={selectedTx}
        tags={txTagObjects}
        txTagIds={txTagIds}
        allTags={tags}
        onClose={() => setSelectedTx(null)}
        onToggleTag={(txId, tagId) => toggleTagOnTransaction(txId, tagId)}
        onAddTag={addTag}
        onRemoveTag={removeTag}
      />
    </main>
  );
}
