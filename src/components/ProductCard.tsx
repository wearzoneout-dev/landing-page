import { siteConfig } from '../config/siteConfig';
import { Product } from '../utils/whatsapp';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  colorIdx: number;
  onSelectColor: (idx: number) => void;
  onQuickView: () => void;
}

export function ProductCard({
  product,
  colorIdx,
  onSelectColor,
  onQuickView,
}: ProductCardProps) {
  const currentColor = product.colors[colorIdx] || product.colors[0];
  const sizeRange =
    product.sizes.length > 1
      ? `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`
      : product.sizes[0];

  return (
    <article
      className="patch-card product-card product-card--clickable"
      onClick={onQuickView}
    >
      <div>
        <button
          type="button"
          className="product-card__media product-card__media-btn"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView();
          }}
          aria-label={`View details for ${product.name}`}
        >
          <SmartImage
            src={currentColor.image}
            alt={`${product.name} in ${currentColor.name}`}
            tintHex={currentColor.hex}
            slotLabel={currentColor.image.replace('/images/', '')}
          />
          <span className="product-card__quick-hint">View details</span>
        </button>

        <div className="product-card__meta-row">
          <span className="product-card__type">
            {product.shirtType || `${product.fit} fit • 100% Cotton`}
          </span>
        </div>
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__desc" title={product.description}>
          {product.description}
        </p>

        <div
          className="swatch-row"
          onClick={(e) => e.stopPropagation()}
        >
          {product.colors.map((c, idx) => (
            <button
              key={c.name}
              type="button"
              className={`swatch-btn ${idx === colorIdx ? 'swatch-btn--active' : ''}`}
              style={{ backgroundColor: c.hex }}
              aria-label={`Select ${c.name} for ${product.name}`}
              aria-pressed={idx === colorIdx}
              onClick={() => onSelectColor(idx)}
            />
          ))}
          <span className="swatch-label">{currentColor.name}</span>
        </div>
      </div>

      <div className="product-card__pricing-box" style={{ marginBottom: 0 }}>
        <div className="product-card__pricing">
          <span className="product-card__price">
            {siteConfig.currency}
            {product.price}
          </span>
          <span className="product-card__sizes">Sizes {sizeRange}</span>
        </div>
        <div className="product-card__wholesale">
          Bulk ({product.minWholesaleQty}+ pcs): {siteConfig.currency}
          {product.wholesalePrice}/tee
        </div>
      </div>
    </article>
  );
}
