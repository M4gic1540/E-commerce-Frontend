import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { User, Package, Settings, LogOut } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Skeleton } from '../../components/ui/skeleton';
import { OrderCard } from '../../components/orders/OrderCard';
import { useAuth } from '../../context/AuthContext';
import { ordersApi, authApi } from '../../services/api';
import type { Order } from '../../data/mockData';
import { toast } from 'sonner';

export default function AccountPage() {
  const { user, isAuthenticated, logout, refreshUser } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [profileForm, setProfileForm] = useState({ name: '', phone: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return;

    const load = async () => {
      setLoading(true);
      try {
        const [profile, ordersRes] = await Promise.all([
          authApi.getProfile(),
          ordersApi.findMyOrders({ limit: 20 }),
        ]);
        setProfileForm({ name: profile.name || '', phone: profile.phone || '' });
        setOrders(ordersRes.data);
      } catch (err) {
        console.error('Error cargando cuenta:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <User className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold mb-4">Inicia sesión para ver tu cuenta</h1>
        <div className="flex gap-4 justify-center">
          <Button asChild className="bg-cta hover:bg-cta/90 text-cta-foreground">
            <Link to="/login">Iniciar Sesión</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/register">Crear Cuenta</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    try {
      await authApi.updateProfile(user.id, {
        name: profileForm.name,
        phone: profileForm.phone,
      });
      await refreshUser();
      toast.success('Perfil actualizado correctamente');
    } catch (err: any) {
      toast.error(err.message || 'Error al actualizar perfil');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
    toast.success('Sesión cerrada');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Mi Cuenta</h1>
          <p className="text-muted-foreground">{user?.email}</p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          <LogOut className="h-4 w-4 mr-2" />
          Cerrar Sesión
        </Button>
      </div>

      <Tabs defaultValue="orders">
        <TabsList>
          <TabsTrigger value="orders">
            <Package className="h-4 w-4 mr-2" /> Mis Pedidos
          </TabsTrigger>
          <TabsTrigger value="profile">
            <Settings className="h-4 w-4 mr-2" /> Perfil
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="mt-6">
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-40 rounded-lg" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-16">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-lg font-semibold mb-2">No tienes pedidos</h2>
              <p className="text-muted-foreground mb-4">
                Tus pedidos aparecerán aquí cuando realices una compra
              </p>
              <Button asChild className="bg-cta hover:bg-cta/90 text-cta-foreground">
                <Link to="/products">Explorar Productos</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="profile" className="mt-6">
          <Card className="p-6 max-w-lg">
            <h2 className="text-lg font-semibold mb-4">Información Personal</h2>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <Label htmlFor="profileName">Nombre</Label>
                <Input
                  id="profileName"
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, name: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label>Correo Electrónico</Label>
                <Input value={user?.email || ''} disabled />
              </div>
              <div>
                <Label htmlFor="profilePhone">Teléfono</Label>
                <Input
                  id="profilePhone"
                  value={profileForm.phone}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, phone: e.target.value })
                  }
                  placeholder="+52 55 1234 5678"
                />
              </div>
              <Button type="submit" disabled={savingProfile}>
                {savingProfile ? 'Guardando...' : 'Guardar Cambios'}
              </Button>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
