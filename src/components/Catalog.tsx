import { useState } from 'react';
import { Product } from '../utils/whatsapp';
import { Search } from "lucide-react";
import {
  CatalogFilterStrip,
  CatalogVisualFilterId,
} from './CatalogFilterStrip';
import { ProductCard } from './ProductCard';
import { RippleButton } from './RippleButton';

interface CatalogProps {
  products: Product[];
  selectedFit: string;
  onSelectFit: (fit: string) => void;
  onQuickView: (product: Product, colorIdx: number) => void;
}

export function Catalog({
  products,
  selectedFit,
  onSelectFit,
  onQuickView,
}: CatalogProps) {
  const [filter, setFilter] = useState<CatalogVisualFilterId>('all');
  const [search, setSearch] = useState('');

  const activeFilter: CatalogVisualFilterId =
    selectedFit === 'oversized' || selectedFit === 'regular'
      ? selectedFit
      : filter;

  const handleSelectFilter = (next: CatalogVisualFilterId) => {
    setFilter(next);
    if (next === 'oversized' || next === 'regular') {
      onSelectFit(next);
    } else {
      onSelectFit('all');
    }
  };

  const query = search.trim().toLowerCase();

  const filtered = products.filter((p) => {
    const typeMatch =
      activeFilter === 'all' ||
      (activeFilter === 'oversized' && p.fit === 'oversized') ||
      (activeFilter === 'regular' && p.fit === 'regular') ||
      (activeFilter === 'retail' &&
        (p.channel === 'retail' || p.channel === 'both')) ||
      (activeFilter === 'wholesale' &&
        (p.channel === 'wholesale' || p.channel === 'both'));

    const searchMatch =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      (p.shirtType && p.shirtType.toLowerCase().includes(query));

    return typeMatch && searchMatch;
  });

  const counts: Record<CatalogVisualFilterId, number> = {
    all: products.length,
    oversized: products.filter((p) => p.fit === 'oversized').length,
    regular: products.filter((p) => p.fit === 'regular').length,
    retail: products.filter((p) => p.channel === 'retail' || p.channel === 'both')
      .length,
    wholesale: products.filter(
      (p) => p.channel === 'wholesale' || p.channel === 'both'
    ).length,
  };

  const [activeColors, setActiveColors] = useState<Record<string, number>>({});

  return (
    <section className="section-block" id="catalog">
      <div className="container">
        <div className="catalog-header-row">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <h2 className="section-head__title">Catalog</h2>
            <p className="section-head__sub">
              Pick a category below, switch colours on any tee, and add items
              to your WhatsApp order cart.
            </p>
          </div>

          <div className="catalog-search-wrap">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tees, GSM, or style..."
              aria-label="Search tees"
              className="catalog-search"
            />
            <button
              type="button"
              aria-label="Search"
              className="catalog-search-btn"
              onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Search size={18} />
            </button>
          </div>
        </div>

        <CatalogFilterStrip
          activeFilter={activeFilter}
          onSelect={handleSelectFilter}
          counts={counts}
        />

        {filtered.length === 0 ? (
          <div className="patch-card catalog-empty" role="status">
            <p className="catalog-empty__text">
              No tees match that search or category yet.
            </p>
            <RippleButton
              variant="secondary"
              size="sm"
              onClick={() => {
                handleSelectFilter('all');
                setSearch('');
              }}
            >
              Show all tees
            </RippleButton>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((product) => {
              const colorIdx = activeColors[product.id] ?? 0;

              return (
                
                <ProductCard
                  key={product.id}
                  product={product}
                  colorIdx={colorIdx}
                  onSelectColor={(idx) =>
                    setActiveColors((prev) => ({ ...prev, [product.id]: idx }))
                  }
                  onQuickView={() => onQuickView(product, colorIdx)}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
