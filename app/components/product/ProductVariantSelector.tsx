import { useState } from 'react';
import { Check } from 'lucide-react';

interface ProductVariant {
  id: string;
  name: string;
  available: boolean;
}

interface ProductVariantSelectorProps {
  title: string;
  variants: ProductVariant[];
  selected?: string;
  onSelect: (id: string) => void;
  type?: 'button' | 'swatch';
}

export function ProductVariantSelector({
  title,
  variants,
  selected,
  onSelect,
  type = 'button',
}: ProductVariantSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium mb-3">
        {title}: {selected && variants.find((v) => v.id === selected)?.name}
      </label>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => variant.available && onSelect(variant.id)}
            disabled={!variant.available}
            className={`px-4 py-2 border rounded-lg transition-colors relative ${
              selected === variant.id
                ? 'border-cta bg-cta/10 text-cta'
                : variant.available
                ? 'border-border hover:border-cta'
                : 'border-border bg-surface text-muted-foreground cursor-not-allowed opacity-50'
            }`}
          >
            {variant.name}
            {selected === variant.id && (
              <Check className="h-4 w-4 absolute top-1 right-1 text-cta" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
