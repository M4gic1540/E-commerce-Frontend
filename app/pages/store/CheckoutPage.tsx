import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ChevronRight, CreditCard, Truck, CheckCircle, Download, Loader2 } from 'lucide-react';
import { formatCLP } from '../../lib/format';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { Separator } from '../../components/ui/separator';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { ordersApi } from '../../services/api';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<{ id: string; order_number: string; receipt_url?: string } | null>(null);
  const [downloadingReceipt, setDownloadingReceipt] = useState(false);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'México',
    phone: '',
    shippingMethod: 'standard',
    paymentMethod: 'card',
  });

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Debes iniciar sesión para pagar</h1>
        <p className="text-muted-foreground mb-6">
          Inicia sesión o crea una cuenta para continuar con tu compra.
        </p>
        <Button asChild className="bg-cta hover:bg-cta/90 text-cta-foreground">
          <Link to="/login">Iniciar Sesión</Link>
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Tu carrito está vacío</h1>
        <Button asChild>
          <Link to="/products">Seguir Comprando</Link>
        </Button>
      </div>
    );
  }

  const shipping = form.shippingMethod === 'express' ? 14.99 : totalPrice >= 50 ? 0 : 9.99;
  const tax = totalPrice * 0.1;
  const total = totalPrice + shipping + tax;

  // ── Pantalla de éxito ──────────────────────────────────────────────────────
  if (completedOrder) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <CheckCircle className="h-20 w-20 mx-auto text-success mb-6" />
        <h1 className="text-3xl font-bold mb-2">¡Pedido Confirmado!</h1>
        <p className="text-muted-foreground mb-1">
          Tu pedido <span className="font-semibold text-foreground">{completedOrder.order_number}</span> ha sido recibido.
        </p>
        <p className="text-muted-foreground mb-8">
          Recibirás una confirmación pronto.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={handleDownloadReceipt}
            disabled={downloadingReceipt}
            className="bg-cta hover:bg-cta/90 text-cta-foreground"
            size="lg"
          >
            {downloadingReceipt ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}
            {downloadingReceipt ? 'Generando boleta...' : 'Descargar Boleta PDF'}
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/account')}>
            Ver mis Pedidos
          </Button>
        </div>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const order = await ordersApi.create({
        items: items.map((item: { id: string; quantity: number }) => ({
          product_id: item.id,
          quantity: item.quantity,
        })),
        shipping_address: {
          first_name: form.firstName,
          last_name: form.lastName,
          address: form.address,
          apartment: form.apartment || undefined,
          city: form.city,
          state: form.state,
          zip_code: form.zipCode,
          country: form.country,
          phone: form.phone || undefined,
        },
        shipping_method: form.shippingMethod,
        payment_method: form.paymentMethod,
      });
      await clearCart();
      toast.success('¡Pedido realizado exitosamente!');
      setCompletedOrder({
        id: order.id,
        order_number: order.order_number,
        receipt_url: order.receipt_url,
      });
    } catch (err: any) {
      toast.error(err.message || 'Error al realizar el pedido');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReceipt = async () => {
    if (!completedOrder) return;
    setDownloadingReceipt(true);
    try {
      let url = completedOrder.receipt_url;
      if (!url) {
        const res = await ordersApi.getReceipt(completedOrder.id);
        url = res.receipt_url;
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      toast.error('No se pudo obtener la boleta. Inténtalo más tarde.');
    } finally {
      setDownloadingReceipt(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link to="/" className="hover:text-primary">Inicio</Link>
        <ChevronRight className="h-4 w-4" />
        <Link to="/cart" className="hover:text-primary">Carrito</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Pago</span>
      </nav>

      <h1 className="text-2xl font-bold mb-8">Finalizar Compra</h1>

      <form onSubmit={handlePlaceOrder}>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Address */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Truck className="h-5 w-5" /> Dirección de Envío
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="address">Dirección</Label>
                  <Input
                    id="address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="apartment">Apartamento / Depto (opcional)</Label>
                  <Input
                    id="apartment"
                    name="apartment"
                    value={form.apartment}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label htmlFor="city">Ciudad</Label>
                  <Input
                    id="city"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="state">Estado</Label>
                  <Input
                    id="state"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="zipCode">Código Postal</Label>
                  <Input
                    id="zipCode"
                    name="zipCode"
                    value={form.zipCode}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Teléfono (opcional)</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </Card>

            {/* Shipping Method */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Método de Envío</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-surface">
                  <input
                    type="radio"
                    name="shippingMethod"
                    value="standard"
                    checked={form.shippingMethod === 'standard'}
                    onChange={handleChange}
                  />
                  <div className="flex-1">
                    <div className="font-medium">Estándar (5-7 días)</div>
                    <div className="text-sm text-muted-foreground">
                    {totalPrice >= 50 ? 'Gratis' : formatCLP(9.99)}
                  </div>
                </div>
              </label>
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-surface">
                  <input
                    type="radio"
                    name="shippingMethod"
                    value="express"
                    checked={form.shippingMethod === 'express'}
                    onChange={handleChange}
                  />
                  <div className="flex-1">
                    <div className="font-medium">Express (2-3 días)</div>
                    <div className="text-sm text-muted-foreground">{formatCLP(14.99)}</div>
                  </div>
                </label>
              </div>
            </Card>

            {/* Payment Method */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5" /> Método de Pago
              </h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-surface">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={form.paymentMethod === 'card'}
                    onChange={handleChange}
                  />
                  <span className="font-medium">Tarjeta de Crédito/Débito</span>
                </label>
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-surface">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="transfer"
                    checked={form.paymentMethod === 'transfer'}
                    onChange={handleChange}
                  />
                  <span className="font-medium">Transferencia Bancaria</span>
                </label>
              </div>
            </Card>
          </div>

          {/* Right: Order Summary */}
          <div>
            <Card className="p-6 sticky top-24">
              <h2 className="text-lg font-semibold mb-4">Resumen del Pedido</h2>

              <div className="space-y-3 mb-4">
                {items.map((item: { id: string; name: string; quantity: number; price: number }) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatCLP(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCLP(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Envío</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-success">GRATIS</span>
                    ) : (
                      formatCLP(shipping)
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Impuesto (10%)</span>
                  <span>{formatCLP(tax)}</span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between text-lg font-bold mb-6">
                <span>Total</span>
                <span className="text-price-highlight">{formatCLP(total)}</span>
              </div>

              <Button
                type="submit"
                className="w-full bg-cta hover:bg-cta/90 text-cta-foreground"
                size="lg"
                disabled={loading}
              >
                {loading ? 'Procesando...' : `Pagar ${formatCLP(total)}`}
              </Button>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
