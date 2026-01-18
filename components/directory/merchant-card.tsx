"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Store, CreditCard, Layers, ShoppingBag } from "lucide-react";
import type { Merchant } from "@/lib/types/ucp";

interface MerchantCardProps {
  merchant: Merchant;
}

const categoryIcons = {
  retail: Store,
  payments: CreditCard,
  platforms: Layers,
  marketplace: ShoppingBag,
};

const categoryLabels = {
  retail: "Retail",
  payments: "Payments",
  platforms: "Platform",
  marketplace: "Marketplace",
};

const statusConfig = {
  live: { label: "Live", variant: "success" as const },
  demo: { label: "Demo", variant: "primary" as const },
  coming_soon: { label: "Coming Soon", variant: "gray" as const },
};

export function MerchantCard({ merchant }: MerchantCardProps) {
  const CategoryIcon = categoryIcons[merchant.category];
  const status = statusConfig[merchant.status];

  const isClickable = merchant.status !== "coming_soon";

  const cardContent = (
    <Card
      hover={isClickable}
      className={!isClickable ? "opacity-60" : ""}
    >
      <div className="flex items-start justify-between mb-4">
        {/* Logo placeholder */}
        <div className="w-14 h-14 bg-surface-secondary rounded-xl flex items-center justify-center">
          <span className="text-2xl font-bold text-primary">
            {merchant.name.charAt(0)}
          </span>
        </div>
        <Badge variant={status.variant} size="sm">
          {status.label}
        </Badge>
      </div>

      <h3 className="text-lg font-semibold text-text-primary mb-1">
        {merchant.name}
      </h3>
      <p className="text-sm text-text-muted mb-3">{merchant.domain}</p>

      {merchant.description && (
        <p className="text-sm text-text-secondary line-clamp-2 mb-4">
          {merchant.description}
        </p>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-surface-border/50">
        <div className="flex items-center gap-1.5 text-text-muted">
          <CategoryIcon className="w-4 h-4" />
          <span className="text-xs font-medium">
            {categoryLabels[merchant.category]}
          </span>
        </div>

        {isClickable && (
          <div className="flex items-center gap-1 text-primary text-sm font-medium">
            View Profile
            <ArrowRight className="w-4 h-4" />
          </div>
        )}
      </div>
    </Card>
  );

  if (!isClickable) {
    return cardContent;
  }

  return (
    <Link href={`/merchant/${merchant.id}`} className="block">
      {cardContent}
    </Link>
  );
}
