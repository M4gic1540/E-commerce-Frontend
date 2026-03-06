import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { formatCLP } from '../../lib/format';
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Skeleton } from '../../components/ui/skeleton';
import { Button } from '../../components/ui/button';
import { KPICard } from '../../components/admin/KPICard';
import { useAuth } from '../../context/AuthContext';
import { analyticsApi, AnalyticsData } from '../../services/api';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export default function AnalyticsDashboardPage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) return;
    analyticsApi
      .getDashboard()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isAuthenticated]);

  if (!isAuthenticated || !isAdmin) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Acceso restringido</h1>
        <p className="text-muted-foreground mb-4">
          {!isAuthenticated ? 'Debes iniciar sesión.' : 'Se requieren permisos de administrador.'}
        </p>
        <Button asChild>
          <Link to={!isAuthenticated ? '/login' : '/'}>
            {!isAuthenticated ? 'Iniciar Sesión' : 'Volver al inicio'}
          </Link>
        </Button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-8">Panel de Analítica</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-lg" />
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <Skeleton className="h-80 rounded-lg" />
          <Skeleton className="h-80 rounded-lg" />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">No se pudieron cargar los datos</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Panel de Analítica</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KPICard
          title="Ingresos del Mes"
          value={formatCLP(data.revenue.current)}
          change={data.revenue.change}
          icon={<DollarSign className="h-4 w-4" />}
        />
        <KPICard
          title="Pedidos del Mes"
          value={data.orders.current.toString()}
          change={data.orders.change}
          icon={<ShoppingCart className="h-4 w-4" />}
        />
        <KPICard
          title="Total Clientes"
          value={data.customers.total.toString()}
          change={0}
          icon={<Users className="h-4 w-4" />}
        />
        <KPICard
          title="Total Productos"
          value={data.products.total.toString()}
          change={0}
          icon={<Package className="h-4 w-4" />}
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Sales Chart */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Ventas por Mes</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.sales_by_month}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => [formatCLP(value), 'Ventas']} />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Products Chart */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Productos Más Vendidos</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.top_products}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip formatter={(value: number) => [formatCLP(value), 'Ingresos']} />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Products Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Top 5 Productos</h2>
          <div className="space-y-3">
            {data.top_products.map((product, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <span className="font-medium">{product.name}</span>
                  <div className="text-sm text-muted-foreground">{product.sales} ventas</div>
                </div>
                <span className="font-semibold">{formatCLP(product.revenue)}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Low Stock Alert */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Productos con Bajo Stock</h2>
          {data.products.low_stock.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              Todos los productos tienen stock suficiente
            </p>
          ) : (
            <div className="space-y-3">
              {data.products.low_stock.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                >
                  <span className="font-medium">{product.name}</span>
                  <span
                    className={`font-semibold ${
                      product.stock < 5 ? 'text-destructive' : 'text-warning'
                    }`}
                  >
                    {product.stock} uds
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
