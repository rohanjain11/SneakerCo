import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const tickerItems = [
  'FREE SHIPPING ON ORDERS OVER $100',
  'USE CODE SPRING20 FOR 20% OFF NEW BALANCE',
  'USE CODE FREESHIP FOR FREE SHIPPING ON ANY ORDER',
  'BLUE AIR MAX RESTOCKING APRIL 2ND',
  'ORANGE DUNK LOW RESTOCKING MARCH 28TH',
];

const categories = [
  { name: 'Running', slug: 'Running' },
  { name: 'Basketball', slug: 'Basketball' },
  { name: 'Lifestyle', slug: 'Lifestyle' },
  { name: 'Skateboarding', slug: 'Skateboarding' },
];

const whyItems = [
  {
    title: 'Authentic Products',
    description: 'All sneakers are 100% authentic, sourced directly from brand authorized distributors.',
    icon: '✓',
  },
  {
    title: 'Free Returns',
    description: '30 day free returns on all unworn items in original packaging.',
    icon: '↩',
  },
  {
    title: 'Fast Shipping',
    description: 'Orders ship within 24 hours. Standard delivery 5-7 days. Express available.',
    icon: '🚚',
  },
  {
    title: 'Loyalty Points',
    description: 'Earn 1 point per dollar spent. Redeem 100 points for $5 off your next order.',
    icon: '★',
  },
];

export default function Home() {
  const featured = products.slice(0, 6);

  return (
    <div>
      {/* Announcement bar */}
      <div className="bg-primary text-white py-2 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex gap-8">
          {[...tickerItems, ...tickerItems].map((text, i) => (
            <span key={i} className="inline-block px-4">
              {text}  •  {' '}
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-background border-b border-border min-h-[80vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-bebas text-5xl sm:text-6xl lg:text-7xl tracking-wide text-white leading-tight">
              FRESH KICKS.
            </h1>
            <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl tracking-wide text-primary mt-2">
              FREE SHIPPING OVER $100.
            </h2>
            <p className="text-text-muted mt-6 max-w-md text-lg">
              The latest drops from Nike, Jordan, Adidas, New Balance, Vans, and Converse. Authentic. Always.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
              >
                Shop All Sneakers
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors"
              >
                New Arrivals
              </Link>
            </div>
          </div>
          <div className="hidden lg:flex justify-center items-center">
            <div className="w-80 h-80 rounded-full bg-primary/20 flex items-center justify-center">
              <svg
                className="w-48 h-48 text-primary opacity-80"
                viewBox="0 0 100 60"
                fill="currentColor"
                aria-hidden
              >
                <path d="M10 45 Q30 20 50 35 Q70 50 90 30 L90 55 L10 55 Z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16 lg:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">FEATURED DROPS</h2>
          <p className="text-text-muted mt-2">Handpicked styles from our catalog.</p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 lg:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">SHOP BY CATEGORY</h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/products?category=${encodeURIComponent(cat.slug)}`}
                className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary/50 hover:bg-card/80 transition-all group"
              >
                <span className="font-bebas text-2xl text-white group-hover:text-primary transition-colors">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Promo banner */}
      <section className="py-12 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
            STUDENT DISCOUNT — 10% OFF WITH VALID STUDENT EMAIL
          </h3>
          <p className="text-white/90 mt-2 max-w-2xl mx-auto">
            Email us at students@sneakerco.com with your .edu address to receive your discount code.
          </p>
        </div>
      </section>

      {/* Why SneakerCo */}
      <section className="py-16 lg:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">WHY SNEAKERCO</h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyItems.map((item) => (
              <div key={item.title} className="bg-card border border-border rounded-lg p-6">
                <div className="text-2xl text-primary mb-3">{item.icon}</div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="text-text-muted text-sm mt-2">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
