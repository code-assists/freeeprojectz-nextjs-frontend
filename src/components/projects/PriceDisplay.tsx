import { formatPrice } from "@/lib/utils";
import { Tag } from "lucide-react";

interface PriceDisplayProps {
  price: number;
  discountedPrice: number;
  size?: "sm" | "md" | "lg";
  showSavings?: boolean;
}

export function PriceDisplay({ price, discountedPrice, size = "md", showSavings = false }: PriceDisplayProps) {
  const hasDiscount = discountedPrice > 0 && discountedPrice < price;
  const discount = hasDiscount ? Math.round(((price - discountedPrice) / price) * 100) : 0;
  const savings = hasDiscount ? price - discountedPrice : 0;

  const sizes = {
    sm: { main: "text-base font-bold", original: "text-xs", badge: "text-xs px-1.5 py-0.5" },
    md: { main: "text-xl font-bold", original: "text-sm", badge: "text-xs px-2 py-0.5" },
    lg: { main: "text-3xl font-bold", original: "text-base", badge: "text-sm px-2.5 py-1" },
  }[size];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {hasDiscount ? (
        <>
          <span className={`text-slate-900 ${sizes.main}`}>{formatPrice(discountedPrice)}</span>
          <span className={`text-slate-400 line-through ${sizes.original}`}>{formatPrice(price)}</span>
          <span className={`inline-flex items-center gap-1 rounded-full font-semibold bg-amber-50 text-amber-700 border border-amber-200 ${sizes.badge}`}>
            <Tag size={10} />
            -{discount}%
          </span>
          {showSavings && (
            <span className="text-emerald-600 text-sm font-medium">
              You save {formatPrice(savings)}!
            </span>
          )}
        </>
      ) : (
        <span className={`text-slate-900 ${sizes.main}`}>{formatPrice(price)}</span>
      )}
    </div>
  );
}
