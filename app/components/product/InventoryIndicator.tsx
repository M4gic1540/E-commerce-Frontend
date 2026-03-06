import { Package, AlertCircle, CheckCircle } from 'lucide-react';

interface InventoryIndicatorProps {
  stock: number;
  lowStockThreshold?: number;
}

export function InventoryIndicator({ stock, lowStockThreshold = 10 }: InventoryIndicatorProps) {
  if (stock === 0) {
    return (
      <div className="flex items-center gap-2 text-error">
        <AlertCircle className="h-4 w-4" />
        <span className="text-sm font-medium">Agotado</span>
      </div>
    );
  }

  if (stock < lowStockThreshold) {
    return (
      <div className="flex items-center gap-2 text-warning">
        <Package className="h-4 w-4" />
        <span className="text-sm font-medium">Solo quedan {stock} en stock</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-success">
      <CheckCircle className="h-4 w-4" />
        <span className="text-sm font-medium">En Stock</span>
    </div>
  );
}
