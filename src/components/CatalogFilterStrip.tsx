export type CatalogVisualFilterId =
  | 'all'
  | 'oversized'
  | 'regular'
  | 'retail'
  | 'wholesale';

interface VisualFilterTile {
  id: CatalogVisualFilterId;
  label: string;
  image: string;
  count: number;
}

interface CatalogFilterStripProps {
  activeFilter: CatalogVisualFilterId;
  onSelect: (id: CatalogVisualFilterId) => void;
  counts: Record<CatalogVisualFilterId, number>;
}

export function CatalogFilterStrip({
  activeFilter,
  onSelect,
  counts,
}: CatalogFilterStripProps) {
  const tiles: VisualFilterTile[] = [
    {
      id: 'all',
      label: 'All Tees',
      image: '/images/hero-1.jpg',
      count: counts.all,
    },
    {
      id: 'oversized',
      label: 'Oversized T-Shirts',
      image: '/images/fit-oversized.jpg',
      count: counts.oversized,
    },
    {
      id: 'regular',
      label: 'Regular Fit Tees',
      image: '/images/fit-regular.jpg',
      count: counts.regular,
    },
    {
      id: 'retail',
      label: 'Retail Drops',
      image: '/images/product-1.jpg',
      count: counts.retail,
    },
    {
      id: 'wholesale',
      label: 'Wholesale & Bulk',
      image: '/images/product-6.jpg',
      count: counts.wholesale,
    },
  ];

  return (
    <div
      className="filter-strip"
      role="group"
      aria-label="Filter catalog by category"
    >
      {/* Signature solid orange lead card inspired by the visual category strip */}
      {/* <button
        type="button"
        className={`filter-lead-card ${activeFilter === 'all' ? 'filter-lead-card--active' : ''}`}
        onClick={() => onSelect('all')}
        aria-pressed={activeFilter === 'all'}
      >
        <span className="filter-lead-card__title">
          Shop
          <br />
          By
          <br />
          Category
        </span>
        <span className="filter-lead-card__arrow" aria-hidden="true">
          →
        </span>
      </button> */}

      {tiles.map((tile) => {
        const isActive = activeFilter === tile.id;
        return (
          <button
            key={tile.id}
            type="button"
            className={`filter-visual-card ${isActive ? 'filter-visual-card--active' : ''}`}
            onClick={() => onSelect(tile.id)}
            aria-pressed={isActive}
          >
            <img
              src={tile.image}
              alt=""
              loading="lazy"
              className="filter-visual-card__img"
            />
            <div className="filter-visual-card__scrim">
              <span className="filter-visual-card__title">{tile.label}</span>
              <span className="filter-visual-card__sub">
                View {tile.count} Tees <span aria-hidden="true">→</span>
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
