import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, getPlaceholderColor } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const [selectedSize, setSelectedSize] = useState(null);
  const [openAccordion, setOpenAccordion] = useState(null);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="font-bebas text-3xl text-white">Product not found</h1>
        <Link to="/products" className="text-primary mt-4 inline-block">Back to Products</Link>
      </div>
    );
  }

  const bgColor = getPlaceholderColor(product.color);
  const lightBg = bgColor + '40';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left: images */}
        <div>
          <div
            className="aspect-square w-full rounded-lg"
            style={{ backgroundColor: bgColor }}
            aria-hidden
          />
          <div className="grid grid-cols-4 gap-2 mt-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-square rounded"
                style={{ backgroundColor: lightBg }}
                aria-hidden
              />
            ))}
          </div>
        </div>

        {/* Right: info */}
        <div>
          <p className="text-text-muted text-sm uppercase tracking-wider">{product.brand}</p>
          <h1 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide mt-1">{product.name}</h1>
          <p className="text-text-muted text-sm mt-2">SKU: {product.sku}</p>
          <p className="font-mono text-3xl text-primary mt-4">${product.price}</p>

          <div className="mt-6">
            {product.inStock ? (
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded text-sm font-medium bg-success/20 text-success">
                  IN STOCK
                </span>
                <span className="text-text-muted text-sm">{product.units} units available</span>
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center px-3 py-1 rounded text-sm font-medium bg-out-of-stock/20 text-out-of-stock w-fit">
                  OUT OF STOCK
                </span>
                <span className="text-text-muted text-sm">
                  Expected restock: {product.restockDate}
                </span>
              </div>
            )}
          </div>

          <p className="text-text-muted mt-4">
            <span className="text-white">Color:</span> {product.color}
          </p>

          <div className="mt-6">
            <p className="text-sm text-white font-medium mb-2">Size (US)</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const available = product.availableSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={!available}
                    onClick={() => available && setSelectedSize(size)}
                    className={`w-12 h-12 rounded border text-sm font-mono transition-colors ${
                      !available
                        ? 'border-border text-text-muted cursor-not-allowed line-through opacity-60'
                        : selectedSize === size
                          ? 'border-primary bg-primary/20 text-primary'
                          : 'border-border text-white hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            {product.inStock ? (
              <button
                type="button"
                className="w-full py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
              >
                ADD TO CART
              </button>
            ) : (
              <button
                type="button"
                className="w-full py-4 bg-card text-text-muted font-semibold rounded-lg border border-border cursor-not-allowed"
              >
                NOTIFY ME WHEN RESTOCKED
              </button>
            )}
          </div>

          <hr className="border-border my-8" />

          <div className="prose prose-invert max-w-none">
            <p className="text-text-muted leading-relaxed">{product.description}</p>
            <h3 className="text-white font-semibold mt-6">Features</h3>
            <ul className="list-none mt-2 space-y-1">
              {product.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-text-muted">
                  <span className="text-success">✓</span> {f}
                </li>
              ))}
            </ul>
            <p className="text-text-muted mt-4">
              <span className="text-white">Care:</span> {product.care}
            </p>
          </div>

          <div className="mt-8 space-y-2">
            <button
              type="button"
              className="w-full flex items-center justify-between py-3 px-4 bg-card border border-border rounded-lg text-left text-white hover:border-primary/50 transition-colors"
              onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
            >
              <span>Shipping Information</span>
              <span className="text-primary">{openAccordion === 'shipping' ? '−' : '+'}</span>
            </button>
            {openAccordion === 'shipping' && (
              <div className="p-4 bg-card border border-border rounded-lg text-text-muted text-sm">
                <p className="mb-2">
                  Orders ship within 24 hours. Standard 5-7 days, free over $100. Express and overnight available.
                </p>
                <Link to="/shipping" className="text-primary hover:underline">Full shipping policy →</Link>
              </div>
            )}
            <button
              type="button"
              className="w-full flex items-center justify-between py-3 px-4 bg-card border border-border rounded-lg text-left text-white hover:border-primary/50 transition-colors"
              onClick={() => setOpenAccordion(openAccordion === 'returns' ? null : 'returns')}
            >
              <span>Returns Policy</span>
              <span className="text-primary">{openAccordion === 'returns' ? '−' : '+'}</span>
            </button>
            {openAccordion === 'returns' && (
              <div className="p-4 bg-card border border-border rounded-lg text-text-muted text-sm">
                <p className="mb-2">
                  30 day free returns on unworn items in original packaging.
                </p>
                <Link to="/returns" className="text-primary hover:underline">Full returns policy →</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
