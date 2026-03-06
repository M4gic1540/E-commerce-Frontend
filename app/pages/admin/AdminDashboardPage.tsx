import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  BarChart3,
  Plus,
  Settings,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Skeleton } from '../../components/ui/skeleton';
import { useAuth } from '../../context/AuthContext';
import { analyticsApi, productsApi, type AnalyticsData } from '../../services/api';
import type { Product } from '../../data/mockData';

interface QuickStats {
  analytics: AnalyticsData | null;
  recentProducts: Product[];
  lowStockProducts: { id: string; name: string; stock: number }[];
}

export default function AdminDashboardPage() {
  const { isAuthenticated, isAdmin, user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<QuickStats>({
    analytics: null,
    recentProducts: [],
    lowStockProducts: [],
  });

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const [analytics, productsRes] = await Promise.all([
          analyticsApi.getDashboard().catch(() => null),
          productsApi.findAll({ page: 1, limit: 5 }).catch(() => ({ data: [], total: 0, totalPages: 0 })),
        ]);

        setStats({
          analytics,
          recentProducts: productsRes.data,
          lowStockProducts: analytics?.products?.low_stock || [],
        });
      } catch (err) {
        console.error('Error cargando datos del dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated, isAdmin]);

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <Shield className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
        <h1 className="text-2xl font-bold mb-4">Acceso restringido</h1>
        <p className="text-muted-foreground mb-6">Debes iniciar sesión para acceder al panel de administración.</p>
        <Button asChild>
          <Link to="/login">Iniciar Sesión</Link>
        </Button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <Shield className="h-16 w-16 mx-auto mb-4 text-destructive" />
        <h1 className="text-2xl font-bold mb-4">Acceso denegado</h1>
        <p className="text-muted-foreground mb-6">
          No tienes permisos de administrador para acceder a esta sección.
        </p>
        <Button asChild variant="outline">
          <Link to="/">Volver al inicio</Link>
        </Button>
      </div>
    );
  }

  const a = stats.analytics;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold">Panel de Administración</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Bienvenido, {user?.name}. Aquí tienes un resumen de tu tienda.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button asChild variant="outline" size="sm" className="sm:size-default">
            <Link to="/admin/analytics">
              <BarChart3 className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Analítica</span>
            </Link>
          </Button>
          <Button asChild size="sm" className="bg-cta hover:bg-cta/90 text-cta-foreground sm:size-default">
            <Link to="/admin/products">
              <Settings className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Gestionar Productos</span>
              <span className="sm:hidden">Gestionar</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8">
          <KPIStatCard
            title="Ingresos del Mes"
            value={`$${(a?.revenue?.current ?? 0).toLocaleString('es-MX', { minimumFractionDigits: 2 })}`}
            change={a?.revenue?.change ?? 0}
            icon={<DollarSign className="h-5 w-5" />}
            color="emerald"
          />
          <KPIStatCard
            title="Pedidos del Mes"
            value={String(a?.orders?.current ?? 0)}
            change={a?.orders?.change ?? 0}
            icon={<ShoppingCart className="h-5 w-5" />}
            color="blue"
          />
          <KPIStatCard
            title="Total Clientes"
            value={String(a?.customers?.total ?? 0)}
            icon={<Users className="h-5 w-5" />}
            color="violet"
          />
          <KPIStatCard
            title="Total Productos"
            value={String(a?.products?.total ?? 0)}
            icon={<Package className="h-5 w-5" />}
            color="amber"
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Acciones Rápidas</h2>
          <div className="space-y-3">
            <Button
              className="w-full justify-start bg-cta hover:bg-cta/90 text-cta-foreground"
              onClick={() => navigate('/admin/products')}
            >
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Producto
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => navigate('/admin/orders')}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Gestionar Pedidos
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => navigate('/admin/analytics')}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Ver Analítica
            </Button>
          </div>
        </Card>

        {/* Order Status Overview */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Estado de Pedidos</h2>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-8 rounded" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <OrderStatusRow label="Pendientes" count={a?.orders?.by_status?.pending ?? 0} color="bg-yellow-500" />
              <OrderStatusRow label="Procesando" count={a?.orders?.by_status?.processing ?? 0} color="bg-blue-500" />
              <OrderStatusRow label="Enviados" count={a?.orders?.by_status?.shipped ?? 0} color="bg-indigo-500" />
              <OrderStatusRow label="Entregados" count={a?.orders?.by_status?.delivered ?? 0} color="bg-emerald-500" />
              <OrderStatusRow label="Cancelados" count={a?.orders?.by_status?.cancelled ?? 0} color="bg-red-500" />
            </div>
          )}
          <Button
            variant="link"
            className="mt-4 p-0 h-auto text-sm"
            onClick={() => navigate('/admin/orders')}
          >
            Ver todos los pedidos <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </Card>

        {/* Low Stock Alert */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-semibold">Stock Bajo</h2>
          </div>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-8 rounded" />
              ))}
            </div>
          ) : stats.lowStockProducts.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Todos los productos tienen stock suficiente.
            </p>
          ) : (
            <div className="space-y-2">
              {stats.lowStockProducts.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                >
                  <span className="text-sm truncate max-w-[180px]">{product.name}</span>
                  <span className={`text-sm font-medium ${product.stock <= 3 ? 'text-destructive' : 'text-amber-600'}`}>
                    {product.stock} uds
                  </span>
                </div>
              ))}
            </div>
          )}
          <Button
            variant="link"
            className="mt-4 p-0 h-auto text-sm"
            onClick={() => navigate('/admin/products')}
          >
            Gestionar inventario <ArrowRight className="h-3 w-3 ml-1" />
          </Button>
        </Card>
      </div>

      {/* Recent Products */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Productos Recientes</h2>
          <Button asChild variant="outline" size="sm">
            <Link to="/admin/products">
              Ver todos <ArrowRight className="h-3 w-3 ml-1" />
            </Link>
          </Button>
        </div>
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 rounded" />
            ))}
          </div>
        ) : stats.recentProducts.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No hay productos todavía.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-left text-sm text-muted-foreground">
                  <th className="pb-3 pr-4">Imagen</th>
                  <th className="pb-3 pr-4">Nombre</th>
                  <th className="pb-3 pr-4">Precio</th>
                  <th className="pb-3 pr-4">Stock</th>
                  <th className="pb-3">Estado</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentProducts.map((product) => (
                  <tr key={product.id} className="border-b last:border-0">
                    <td className="py-3 pr-4">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded"
                      />
                    </td>
                    <td className="py-3 pr-4 font-medium">{product.name}</td>
                    <td className="py-3 pr-4">${product.price.toFixed(2)}</td>
                    <td className="py-3 pr-4">
                      <span className={product.stock < 10 ? 'text-destructive font-medium' : ''}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                          product.featured
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {product.featured ? 'Destacado' : 'Normal'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Top Products */}
      {!loading && a?.top_products && a.top_products.length > 0 && (
        <Card className="p-6 mt-6">
          <h2 className="text-lg font-semibold mb-4">Productos Más Vendidos</h2>
          <div className="space-y-3">
            {a.top_products.map((product, index) => (
                <div className="flex items-center justify-between py-2 border-b last:border-0 gap-2">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <span className="text-sm font-bold text-muted-foreground w-6 shrink-0">#{index + 1}</span>
                  <span className="text-sm font-medium truncate">{product.name}</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-4 text-sm shrink-0">
                  <span className="text-muted-foreground whitespace-nowrap">{product.sales} ventas</span>
                  <span className="font-medium whitespace-nowrap">${product.revenue.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

/* ─── Sub-components ─── */

function KPIStatCard({
  title,
  value,
  change,
  icon,
  color,
}: {
  title: string;
  value: string;
  change?: number;
  icon: React.ReactNode;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    emerald: 'bg-emerald-100 text-emerald-700',
    blue: 'bg-blue-100 text-blue-700',
    violet: 'bg-violet-100 text-violet-700',
    amber: 'bg-amber-100 text-amber-700',
  };

  return (
    <Card className="p-3 sm:p-6">
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <span className="text-xs sm:text-sm text-muted-foreground">{title}</span>
        <div className={`p-1.5 sm:p-2 rounded-lg ${colorMap[color] || 'bg-gray-100 text-gray-700'}`}>
          {icon}
        </div>
      </div>
      <p className="text-lg sm:text-2xl font-bold truncate">{value}</p>
      {change !== undefined && (
        <div className="flex items-center gap-1 mt-1 flex-wrap">
          {change >= 0 ? (
            <TrendingUp className="h-3 w-3 text-emerald-600" />
          ) : (
            <TrendingDown className="h-3 w-3 text-destructive" />
          )}
          <span className={`text-xs font-medium ${change >= 0 ? 'text-emerald-600' : 'text-destructive'}`}>
            {change >= 0 ? '+' : ''}{change.toFixed(1)}%
          </span>
          <span className="text-xs text-muted-foreground hidden sm:inline">vs mes anterior</span>
        </div>
      )}
    </Card>
  );
}

function OrderStatusRow({
  label,
  count,
  color,
}: {
  label: string;
  count: number;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
        <span className="text-sm">{label}</span>
      </div>
      <span className="text-sm font-medium">{count}</span>
    </div>
  );
}
