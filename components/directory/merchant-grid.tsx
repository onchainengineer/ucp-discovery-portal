"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { MerchantCard } from "./merchant-card";
import type { Merchant, MerchantCategory } from "@/lib/types/ucp";
import { cn } from "@/lib/utils/cn";

interface MerchantGridProps {
  merchants: Merchant[];
}

const categories: { id: MerchantCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "retail", label: "Retail" },
  { id: "payments", label: "Payments" },
  { id: "platforms", label: "Platforms" },
  { id: "marketplace", label: "Marketplace" },
];

export function MerchantGrid({ merchants }: MerchantGridProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<
    MerchantCategory | "all"
  >("all");

  const filteredMerchants = useMemo(() => {
    return merchants.filter((merchant) => {
      const matchesSearch =
        search === "" ||
        merchant.name.toLowerCase().includes(search.toLowerCase()) ||
        merchant.domain.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "all" || merchant.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [merchants, search, activeCategory]);

  return (
    <div>
      {/* Search and filters */}
      <div className="mb-8 space-y-4">
        <Input
          type="text"
          placeholder="Search merchants by name or domain..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          icon={<Search className="w-5 h-5" />}
          className="max-w-md"
        />

        {/* Category tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
                activeCategory === category.id
                  ? "bg-primary text-white"
                  : "bg-surface-secondary text-text-secondary hover:bg-surface-border/50"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-text-muted mb-4">
        {filteredMerchants.length} merchant
        {filteredMerchants.length !== 1 ? "s" : ""} found
      </p>

      {/* Grid */}
      {filteredMerchants.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMerchants.map((merchant) => (
            <MerchantCard key={merchant.id} merchant={merchant} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-text-secondary">
            No merchants found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
}
