import { Product } from '../../data/mockData';
import { Link } from 'react-router';
import { Star, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';

interface WishlistItemProps {
  product: Product;
  onRemove?: (productId: string) => void;
}

export function WishlistItem({ product, onRemove }: WishlistItemProps) {
  return (
    <div className="flex gap-4 p-4 border border-border rounded-lg hover:border-cta transition-colors">
      <Link to={`/product/${product.id}`} className="shrink-0">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-24 h-24 object-cover rounded-lg"
        />
      </Link>

      <div className="flex-1 min-w-0">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-medium text-lg mb-1 hover:text-cta transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <div className="text-sm text-muted-foreground mb-2">{product.category}</div>

        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating)
                    ? 'fill-warning text-warning'
                    : 'text-border'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-price-highlight">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          {onRemove && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onRemove(product.id)}
              className="text-error hover:text-error hover:bg-error/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
