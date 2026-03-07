import { Link } from 'react-router';
import { ArrowRight, Truck, Shield, RotateCcw } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { ProductCard } from '../../components/product/ProductCard';
import { CategoryCard } from '../../components/product/CategoryCard';
import { Skeleton } from '../../components/ui/skeleton';
import { productsApi, categoriesApi } from '../../services/api';
import type { Product, Category } from '../../data/mockData';
import { Companies } from '../../components/common/Companies';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [prods, cats] = await Promise.all([
          productsApi.findFeatured(),
          categoriesApi.findAll(),
        ]);
        setFeaturedProducts(prods);
        setCategories(cats);
      } catch (err) {
        console.error('Error cargando datos:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Descubre Productos Increíbles
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Compra las últimas tendencias con precios exclusivos. Envío gratis en pedidos
            mayores a $50.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              size="lg"
              className="bg-cta hover:bg-cta/90 text-cta-foreground"
            >
              <Link to="/products">
                Comprar Ahora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white">
              <Link to="/products">Ver Catálogo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Categorías Populares</h2>
          <Link
            to="/products"
            className="text-sm text-cta hover:underline flex items-center gap-1"
          >
            Ver Todas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-video rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </section>

      {/* Companies */}
      <Companies />

      {/* Featured Products */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Productos Destacados</h2>
            <Link
              to="/products"
              className="text-sm text-cta hover:underline flex items-center gap-1"
            >
              Ver Todos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-80 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-cta to-cta/80 rounded-2xl p-8 md:p-12 text-cta-foreground text-center">
          <h2 className="text-3xl font-bold mb-4">Ofertas de Temporada</h2>
          <p className="text-lg mb-6 opacity-90">Hasta 50% de descuento en productos seleccionados</p>
          <Button asChild size="lg" variant="outline" className="bg-white/20 border-white/30 text-white hover:bg-white/30 hover:text-white">
            <Link to="/products">Ver Ofertas</Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <Truck className="h-10 w-10 mx-auto mb-4 text-cta" />
            <h3 className="font-semibold mb-2">Envío Gratis</h3>
            <p className="text-sm text-muted-foreground">En pedidos mayores a $50</p>
          </div>
          <div className="text-center p-6">
            <Shield className="h-10 w-10 mx-auto mb-4 text-cta" />
            <h3 className="font-semibold mb-2">Pago Seguro</h3>
            <p className="text-sm text-muted-foreground">Transacciones 100% protegidas</p>
          </div>
          <div className="text-center p-6">
            <RotateCcw className="h-10 w-10 mx-auto mb-4 text-cta" />
            <h3 className="font-semibold mb-2">Devoluciones Fáciles</h3>
            <p className="text-sm text-muted-foreground">30 días para devoluciones</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Suscríbete a Nuestro Boletín</h2>
          <p className="text-muted-foreground mb-6">
            Recibe las últimas ofertas y novedades directamente en tu correo
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-cta"
            />
            <Button className="bg-cta hover:bg-cta/90 text-cta-foreground">
              Suscribirse
            </Button>
          </form>
        </div>
      </section>

    </div>
  );
}
