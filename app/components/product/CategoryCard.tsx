import { Link } from 'react-router';
import { Category } from '../../data/mockData';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link to={`/products?category_id=${category.id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow">
        <div className="aspect-video overflow-hidden">
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
          <p className="text-sm text-muted-foreground">{category.productCount} productos</p>
        </div>
      </div>
    </Link>
  );
}
