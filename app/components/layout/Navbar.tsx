import { ShoppingCart, Search, User, Menu, X, LogIn, LogOut, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCart();
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-xl font-semibold">
            ShopHub
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm hover:text-primary transition-colors">
              Inicio
            </Link>
            <Link to="/products" className="text-sm hover:text-primary transition-colors">
              Productos
            </Link>
            {isAdmin && (
              <>
                <Link to="/admin" className="text-sm hover:text-primary transition-colors flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5" />
                  Admin
                </Link>
                <Link to="/admin/orders" className="text-sm hover:text-primary transition-colors">
                  Pedidos
                </Link>
                <Link to="/admin/analytics" className="text-sm hover:text-primary transition-colors">
                  Analítica
                </Link>
              </>
            )}
          </div>

          {/* Search Bar (Desktop) */}
          <form onSubmit={handleSearch} className="hidden md:block flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar productos..."
                className="pl-10 bg-surface"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Link to="/account">
                  <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="text-sm max-w-24 truncate">{user?.name}</span>
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden md:flex"
                  onClick={handleLogout}
                  title="Cerrar sesión"
                  aria-label="Cerrar sesión"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <Link to="/login" aria-label="Iniciar sesión">
                <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  <span className="text-sm">Ingresar</span>
                </Button>
              </Link>
            )}
            <Link to="/cart" className="relative" aria-label="Carrito de compras">
              <Button variant="ghost" size="icon" aria-label={`Carrito de compras${totalItems > 0 ? `, ${totalItems} artículos` : ''}`}>
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-cta text-cta-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-4">
            <form onSubmit={handleSearch} className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar productos..."
                className="pl-10 bg-surface"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
            <Link to="/" className="block text-sm hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Inicio
            </Link>
            <Link to="/products" className="block text-sm hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Productos
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/account" className="block text-sm hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
                  Mi Cuenta
                </Link>
                {isAdmin && (
                  <>
                    <div className="border-t border-border pt-2 mt-2">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Administración</span>
                    </div>
                    <Link to="/admin" className="flex items-center gap-1 text-sm hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
                      <Shield className="h-3.5 w-3.5" />
                      Panel Admin
                    </Link>
                    <Link to="/admin/orders" className="block text-sm hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
                      Gestión de Pedidos
                    </Link>
                    <Link to="/admin/products" className="block text-sm hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
                      Gestión de Productos
                    </Link>
                    <Link to="/admin/analytics" className="block text-sm hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
                      Analítica
                    </Link>
                  </>
                )}
                <button className="block text-sm text-destructive hover:underline" onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <Link to="/login" className="block text-sm text-cta hover:underline" onClick={() => setMobileMenuOpen(false)}>
                Iniciar Sesión
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
