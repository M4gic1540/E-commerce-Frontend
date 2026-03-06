import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
  reviewCount?: number;
}

export function RatingStars({ rating, size = 'md', showNumber = false, reviewCount }: RatingStarsProps) {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`${sizeClasses[size]} ${
              i < Math.floor(rating)
                ? 'fill-warning text-warning'
                : i < rating
                ? 'fill-warning/50 text-warning'
                : 'text-border'
            }`}
          />
        ))}
      </div>
      {showNumber && (
        <span className="text-sm text-muted-foreground">
          {rating.toFixed(1)} {reviewCount && `(${reviewCount})`}
        </span>
      )}
    </div>
  );
}
