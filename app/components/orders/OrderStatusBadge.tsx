import { Badge } from '../ui/badge';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const statusConfig = {
    pending: { label: 'Pendiente', className: 'bg-muted text-muted-foreground' },
    processing: { label: 'En Proceso', className: 'bg-cta/10 text-cta' },
    shipped: { label: 'Enviado', className: 'bg-warning/10 text-warning' },
    delivered: { label: 'Entregado', className: 'bg-success/10 text-success' },
    cancelled: { label: 'Cancelado', className: 'bg-error/10 text-error' },
  };

  const config = statusConfig[status];

  return (
    <Badge variant="secondary" className={config.className}>
      {config.label}
    </Badge>
  );
}
