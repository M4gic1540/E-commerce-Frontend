import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '../../components/product/ProductCard';
import { FilterPanel } from '../../components/common/FilterPanel';
import { SortDropdown, SortOption } from '../../components/common/SortDropdown';
import { SearchBar } from '../../components/common/SearchBar';
import { Skeleton } from '../../components/ui/skeleton';
import { Button } from '../../components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../../components/ui/sheet';
import { productsApi, categoriesApi, PaginatedResult } from '../../services/api';
import type { Product, Category } from '../../data/mockData';

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState<Omit<PaginatedResult<Product>, 'data'>>({
    total: 0,
    page: 1,
    limit: 12,
    totalPages: 0,
  });

  // Filters from URL
  const categoryIdParam = searchParams.get('category_id') || '';
  const searchParam = searchParams.get('search') || '';
  const sortParam = (searchParams.get('sort') as SortOption) || 'featured';

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    categoryIdParam ? [categoryIdParam] : [],
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [minRating, setMinRating] = useState<number | undefined>(undefined);
  const [sortBy, setSortBy] = useState<SortOption>(sortParam);
  const [search, setSearch] = useState(searchParam);
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Load categories once
  useEffect(() => {
    categoriesApi.findAll().then(setCategories).catch(console.error);
  }, []);

  // Sync URL category_id param
  useEffect(() => {
    if (categoryIdParam && !selectedCategories.includes(categoryIdParam)) {
      setSelectedCategories([categoryIdParam]);
    }
  }, [categoryIdParam]);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await productsApi.findAll({
        page: currentPage,
        limit: 12,
        category_id: selectedCategories[0] || undefined,
        search: search || undefined,
        min_price: priceRange[0] > 0 ? priceRange[0] : undefined,
        max_price: priceRange[1] < 500 ? priceRange[1] : undefined,
        min_rating: minRating,
        sort: sortBy,
      });
      setProducts(res.data);
      setPagination({ total: res.total, page: res.page, limit: res.limit, totalPages: res.totalPages });
    } catch (err) {
      console.error('Error cargando productos:', err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, selectedCategories, search, priceRange, minRating, sortBy]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [categoryId],
    );
    setCurrentPage(1);
  };

  const handlePriceRangeChange = (range: [number, number]) => {
    setPriceRange(range);
    setCurrentPage(1);
  };

  const handleRatingChange = (rating: number) => {
    setMinRating(minRating === rating ? undefined : rating);
    setCurrentPage(1);
  };

  const handleSearch = (query: string) => {
    setSearch(query);
    setCurrentPage(1);
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set('search', query);
    } else {
      params.delete('search');
    }
    setSearchParams(params);
  };

  const handleSortChange = (value: SortOption) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 500]);
    setMinRating(undefined);
    setSearch('');
    setCurrentPage(1);
    setSearchParams({});
  };

  const categoryOptions = categories.map((c) => ({
    id: c.id,
    label: c.name,
    count: c.productCount,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Productos</h1>
          <p className="text-muted-foreground">
            {pagination.total} productos encontrados
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Mobile filter button */}
          <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="lg:hidden">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filtros
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Filtros</SheetTitle>
              </SheetHeader>
              <div className="mt-4">
                <FilterPanel
                  categories={categoryOptions}
                  selectedCategories={selectedCategories}
                  onCategoryChange={(id) => { handleCategoryChange(id); }}
                  priceRange={priceRange}
                  onPriceRangeChange={handlePriceRangeChange}
                  minRating={minRating}
                  onRatingChange={handleRatingChange}
                  onClearFilters={() => { handleClearFilters(); setFiltersOpen(false); }}
                />
              </div>
            </SheetContent>
          </Sheet>
          <SearchBar
            placeholder="Buscar productos..."
            onSearch={handleSearch}
            className="w-40 sm:w-64"
          />
          <SortDropdown value={sortBy} onChange={handleSortChange} />
        </div>
      </div>

      {/* Content */}
      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <FilterPanel
            categories={categoryOptions}
            selectedCategories={selectedCategories}
            onCategoryChange={handleCategoryChange}
            priceRange={priceRange}
            onPriceRangeChange={handlePriceRangeChange}
            minRating={minRating}
            onRatingChange={handleRatingChange}
            onClearFilters={handleClearFilters}
          />
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-80 rounded-lg" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">
                No se encontraron productos
              </p>
              <Button onClick={handleClearFilters} variant="outline">
                Limpiar Filtros
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    Anterior
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                      .filter(
                        (p) =>
                          p === 1 ||
                          p === pagination.totalPages ||
                          Math.abs(p - currentPage) <= 2,
                      )
                      .map((p, idx, arr) => (
                        <span key={p}>
                          {idx > 0 && arr[idx - 1] !== p - 1 && (
                            <span className="px-2 text-muted-foreground">...</span>
                          )}
                          <Button
                            variant={p === currentPage ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setCurrentPage(p)}
                          >
                            {p}
                          </Button>
                        </span>
                      ))}
                  </div>
                  <Button
                    variant="outline"
                    onClick={() =>
                      setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))
                    }
                    disabled={currentPage === pagination.totalPages}
                  >
                    Siguiente
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
