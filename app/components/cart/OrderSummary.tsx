import { useCart } from '../../context/CartContext';
import { Card } from '../ui/card';
import { Separator } from '../ui/separator';

interface OrderSummaryProps {
  showShipping?: boolean;
  shippingCost?: number;
  showTax?: boolean;
  taxRate?: number;
}

export function OrderSummary({
  showShipping = true,
  shippingCost = 0,
  showTax = true,
  taxRate = 0.1,
}: OrderSummaryProps) {
  const { totalPrice, totalItems } = useCart();

  const shipping = shippingCost;
  const tax = showTax ? totalPrice * taxRate : 0;
  const total = totalPrice + shipping + tax;

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Resumen del Pedido</h3>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal ({totalItems} artículos)</span>
          <span className="font-medium">${totalPrice.toFixed(2)}</span>
        </div>

        {showShipping && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Envío</span>
            <span className="font-medium">
              {shipping === 0 ? (
                <span className="text-success">GRATIS</span>
              ) : (
                `$${shipping.toFixed(2)}`
              )}
            </span>
          </div>
        )}

        {showTax && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Impuesto ({(taxRate * 100).toFixed(0)}%)</span>
            <span className="font-medium">${tax.toFixed(2)}</span>
          </div>
        )}

        {showShipping && totalPrice < 50 && totalPrice > 0 && (
          <div className="text-xs text-muted-foreground bg-surface p-3 rounded-lg">
            Agrega ${(50 - totalPrice).toFixed(2)} más para envío gratis
          </div>
        )}
      </div>

      <Separator className="my-4" />

      <div className="flex justify-between items-center">
        <span className="text-lg font-semibold">Total</span>
        <span className="text-2xl font-bold text-price-highlight">${total.toFixed(2)}</span>
      </div>
    </Card>
  );
}
