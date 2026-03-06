import { Clock } from 'lucide-react';

interface DeliveryTimeIndicatorProps {
  estimatedDays: string | number;
  inStock?: boolean;
}

export function DeliveryTimeIndicator({ estimatedDays, inStock = true }: DeliveryTimeIndicatorProps) {
  if (!inStock) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <Clock className="h-4 w-4" />
        <span className="text-sm">No disponible actualmente</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-success">
      <Clock className="h-4 w-4" />
      <span className="text-sm font-medium">
        Entrega en {estimatedDays} {typeof estimatedDays === 'number' ? 'días' : ''}
      </span>
    </div>
  );
}
