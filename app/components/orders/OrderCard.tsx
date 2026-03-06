import { useState } from 'react';
import { Order } from '../../data/mockData';
import { formatCLP } from '../../lib/format';
import { Card } from '../ui/card';
import { OrderStatusBadge } from './OrderStatusBadge';
import { Button } from '../ui/button';
import { ChevronRight, Download, Loader2 } from 'lucide-react';
import { ordersApi } from '../../services/api';
import { toast } from 'sonner';

interface OrderCardProps {
  order: Order;
  onViewDetails?: () => void;
}

export function OrderCard({ order, onViewDetails }: OrderCardProps) {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReceipt = async () => {
    setDownloading(true);
    try {
      let url = order.receipt_url;
      if (!url) {
        const res = await ordersApi.getReceipt(order.id);
        url = res.receipt_url;
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      toast.error('No se pudo obtener la boleta. Inténtalo más tarde.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Card className="p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="font-semibold text-lg mb-1">Pedido {order.orderNumber || order.id.slice(0, 8)}</div>
          <div className="text-sm text-muted-foreground">
            Realizado el {new Date(order.date).toLocaleDateString()}
          </div>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="border-t border-border pt-4 mb-4">
        <div className="text-sm mb-3">
          <div className="font-medium mb-1">Artículos:</div>
          <ul className="space-y-1">
            {order.items.map((item, index) => (
              <li key={index} className="text-muted-foreground">
                {item.productName} × {item.quantity}
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <span className="text-muted-foreground">Total: </span>
          <span className="font-bold text-price-highlight">{formatCLP(order.total)}</span>
        </div>
      </div>

      <div className={`flex gap-2 ${onViewDetails ? '' : 'justify-end'}`}>
        {onViewDetails && (
          <Button variant="outline" className="flex-1" onClick={onViewDetails}>
            Ver Detalles
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        )}
        <Button
          variant="outline"
          className="flex-1 text-primary border-primary/40 hover:bg-primary/5"
          onClick={handleDownloadReceipt}
          disabled={downloading}
        >
          {downloading ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Download className="h-4 w-4 mr-2" />
          )}
          {downloading ? 'Obteniendo...' : 'Descargar Boleta'}
        </Button>
      </div>
    </Card>
  );
}
