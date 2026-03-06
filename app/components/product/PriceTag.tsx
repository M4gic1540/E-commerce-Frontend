import { formatCLP } from '../../lib/format';

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  showDiscount?: boolean;
}

export function PriceTag({ price, originalPrice, size = 'md', showDiscount = true }: PriceTagProps) {
  const sizeClasses = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className={`${sizeClasses[size]} font-bold text-price-highlight`}>
        {formatCLP(price)}
      </span>
      {originalPrice && (
        <>
          <span className="text-muted-foreground line-through">
            {formatCLP(originalPrice)}
          </span>
          {showDiscount && discount > 0 && (
            <span className="text-xs bg-discount-bg text-discount-foreground px-2 py-1 rounded font-semibold">
              Ahorra {discount}%
            </span>
          )}
        </>
      )}
    </div>
  );
}
