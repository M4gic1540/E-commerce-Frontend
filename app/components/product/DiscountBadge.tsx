import { Badge } from '../ui/badge';

interface DiscountBadgeProps {
  originalPrice: number;
  currentPrice: number;
}

export function DiscountBadge({ originalPrice, currentPrice }: DiscountBadgeProps) {
  const discount = Math.round(((originalPrice - currentPrice) / originalPrice) * 100);

  if (discount <= 0) return null;

  return (
    <Badge className="bg-discount-bg text-discount-foreground hover:bg-discount-bg">
      -{discount}%
    </Badge>
  );
}
