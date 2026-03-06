import { Link } from 'react-router';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCLP } from '../../lib/format';
import { Button } from '../../components/ui/button';
import { QuantityStepper } from '../../components/cart/QuantityStepper';
import { EmptyState } from '../../components/common/EmptyState';
import { Card } from '../../components/ui/card';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  const shipping = totalPrice > 50 ? 0 : 9.99;
  const tax = totalPrice * 0.1;
  const total = totalPrice + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <EmptyState
          icon={<ShoppingBag className="h-16 w-16" />}
          title="Tu carrito está vacío"
          description="Agrega algunos productos para comenzar"
          action={
            <Button asChild className="bg-cta hover:bg-cta/90 text-cta-foreground">
              <Link to="/products">Explorar Productos</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-semibold mb-8">Carrito de Compras</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.id} className="p-6">
                <div className="flex gap-6">
                  <Link to={`/product/${item.id}`} className="flex-shrink-0">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between mb-2">
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-semibold text-lg hover:text-cta transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id)}
                        className="text-error hover:text-error hover:bg-error/10"
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>

                    <div className="text-sm text-muted-foreground mb-3">
                      {item.category}
                      {(item.selectedColor || item.selectedSize) && (
                        <>
                          {' • '}
                          {item.selectedColor && `Color: ${item.selectedColor}`}
                          {item.selectedColor && item.selectedSize && ', '}
                          {item.selectedSize && `Talla: ${item.selectedSize}`}
                        </>
                      )}
                    </div>

                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <QuantityStepper
                        value={item.quantity}
                        onChange={(qty) => updateQuantity(item.id, qty)}
                        max={item.stock}
                      />
                      <div className="text-right">
                        <div className="text-2xl font-bold text-price-highlight">
                          {formatCLP(item.price * item.quantity)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatCLP(item.price)} c/u
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-semibold mb-6">Resumen del Pedido</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatCLP(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Envío</span>
                  <span className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-success">GRATIS</span>
                    ) : (
                      formatCLP(shipping)
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Impuesto (10%)</span>
                  <span className="font-medium">{formatCLP(tax)}</span>
                </div>
                {totalPrice < 50 && (
                  <div className="text-sm text-muted-foreground bg-surface p-3 rounded-lg">
                    Agrega {formatCLP(50 - totalPrice)} más para envío gratis
                  </div>
                )}
              </div>

              <div className="border-t border-border pt-4 mb-6">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-price-highlight">{formatCLP(total)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  className="w-full bg-cta hover:bg-cta/90 text-cta-foreground"
                  size="lg"
                  asChild
                >
                  <Link to="/checkout">Proceder al Pago</Link>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/products">Seguir Comprando</Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
