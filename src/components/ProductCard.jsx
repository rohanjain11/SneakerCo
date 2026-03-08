import { Link } from 'react-router-dom';
import { getPlaceholderColor } from '../data/products';

export default function ProductCard({ product }) {
  const bgColor = getPlaceholderColor(product.color);

  return (
    <article className="bg-card border border-border rounded-lg overflow-hidden group hover:border-primary/50 transition-colors">
      <Link to={`/product/${product.id}`} className="block">
        <div
          className="aspect-square w-full"
          style={{ backgroundColor: bgColor }}
          aria-hidden
        />
        <div className="p-4">
          <p className="text-text-muted text-xs uppercase tracking-wider">{product.brand}</p>
          <h3 className="font-semibold text-white mt-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="font-mono text-primary text-lg mt-2">${product.price}</p>
          <div className="mt-3 flex items-center gap-2">
            {product.inStock ? (
              <>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-success/20 text-success">
                  IN STOCK
                </span>
              </>
            ) : (
              <>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-out-of-stock/20 text-out-of-stock">
                  OUT OF STOCK
                </span>
                {product.restockDate && (
                  <span className="text-text-muted text-xs">Restocking {product.restockDate}</span>
                )}
              </>
            )}
          </div>
          <span className="inline-block mt-3 text-sm text-primary font-medium group-hover:underline">
            View Product →
          </span>
        </div>
      </Link>
    </article>
  );
}
