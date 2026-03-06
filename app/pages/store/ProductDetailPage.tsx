import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { ShoppingCart, ChevronRight, Star } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Skeleton } from '../../components/ui/skeleton';
import { QuantityStepper } from '../../components/cart/QuantityStepper';
import { ProductCard } from '../../components/product/ProductCard';
import { useCart } from '../../context/CartContext';
import { productsApi } from '../../services/api';
import type { Product } from '../../data/mockData';
import { toast } from 'sonner';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setSelectedImage(0);
    setQuantity(1);
    setSelectedColor(undefined);
    setSelectedSize(undefined);

    productsApi
      .findOne(id)
      .then(async (prod) => {
        setProduct(prod);
        if (prod.variants?.color?.[0]) setSelectedColor(prod.variants.color[0]);
        if (prod.variants?.size?.[0]) setSelectedSize(prod.variants.size[0]);
        // Load related products
        if (prod.category_id) {
          try {
            const res = await productsApi.findAll({
              category_id: prod.category_id,
              limit: 5,
            });
            setRelatedProducts(res.data.filter((p) => p.id !== prod.id).slice(0, 4));
          } catch {}
        }
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    try {
      await addToCart(product, quantity, { color: selectedColor, size: selectedSize });
      toast.success('Agregado al carrito');
    } catch {
      toast.error('Error al agregar al carrito');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="aspect-square rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
        <Button asChild>
          <Link to="/products">Volver a productos</Link>
        </Button>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link to="/" className="hover:text-primary">
          Inicio
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link to="/products" className="hover:text-primary">
          Productos
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{product.name}</span>
      </nav>

      {/* Product Detail */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {/* Images */}
        <div>
          <div className="aspect-square bg-surface rounded-lg overflow-hidden mb-4">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.name}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    idx === selectedImage ? 'border-cta' : 'border-border'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="text-sm text-muted-foreground mb-2">{product.category}</div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-warning text-warning'
                      : 'text-border'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating} ({product.reviewCount} reseñas)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-price-highlight">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="bg-discount-bg text-discount-foreground px-2 py-1 rounded text-sm font-semibold">
                  -{discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-muted-foreground mb-6">{product.description}</p>

          {/* Variants */}
          {product.variants?.color && (
            <div className="mb-4">
              <h3 className="font-medium mb-2">Color</h3>
              <div className="flex gap-2">
                {product.variants.color.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg border text-sm ${
                      selectedColor === color
                        ? 'border-cta bg-cta/10 text-cta'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.variants?.size && (
            <div className="mb-6">
              <h3 className="font-medium mb-2">Talla</h3>
              <div className="flex gap-2">
                {product.variants.size.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border text-sm ${
                      selectedSize === size
                        ? 'border-cta bg-cta/10 text-cta'
                        : 'border-border hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stock status */}
          <div className="mb-6">
            {product.stock > 10 ? (
              <span className="text-success text-sm font-medium">En stock</span>
            ) : product.stock > 0 ? (
              <span className="text-warning text-sm font-medium">
                Solo quedan {product.stock} unidades
              </span>
            ) : (
              <span className="text-destructive text-sm font-medium">Agotado</span>
            )}
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
            <QuantityStepper
              value={quantity}
              onChange={setQuantity}
              max={product.stock}
            />
            <Button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full sm:flex-1 bg-cta hover:bg-cta/90 text-cta-foreground"
              size="lg"
            >
              <ShoppingCart className="h-5 w-5 shrink-0 mr-2" />
              Agregar al Carrito
            </Button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-6">Productos Relacionados</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
